import { readEntries, ROOT } from "./lib.mjs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const strict = process.argv.includes("--strict");
const timeoutMs = 15000;
const concurrency = 6;

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

async function inspect(url) {
  if (!isHttpUrl(url)) {
    return { url, result: "dead", detail: "不是合法的 http(s) URL" };
  }

  const request = async (method) => {
    const response = await fetch(url, {
      method,
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        "user-agent":
          "awesome-reborn-link-check/0.1 (+https://github.com/; preservation link audit)",
        accept: "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8"
      }
    });
    return response;
  };

  try {
    // 一些旧站点不支持 HEAD，或对 HEAD 错误地返回 404/400。
    // 只在明确的“方法不支持/疑似误报”状态码上回退一次 GET。
    let response = await request("HEAD");
    if ([400, 404, 405, 410, 501].includes(response.status)) {
      response = await request("GET");
    }

    const status = response.status;
    if (status >= 200 && status < 400) {
      return { url, result: "ok", status, detail: "可访问" };
    }
    if ([401, 403, 429].includes(status)) {
      return {
        url,
        result: "protected",
        status,
        detail: "站点可解析，但拒绝了自动访问"
      };
    }
    if ([404, 410].includes(status)) {
      return { url, result: "dead", status, detail: "页面不存在或已移除" };
    }
    return {
      url,
      result: "unstable",
      status,
      detail: "非预期状态码"
    };
  } catch (error) {
    return {
      url,
      result: "error",
      detail: error?.name === "TimeoutError" ? "请求超时" : String(error?.message ?? error)
    };
  }
}

const data = await readEntries();
const refs = new Map();
for (const e of data.entries) {
  for (const link of e.links) {
    if (!refs.has(link.url)) refs.set(link.url, []);
    refs.get(link.url).push(`${e.id}（${e.name}）`);
  }
}

const urls = [...refs.keys()];
const results = [];
let cursor = 0;

async function worker() {
  while (cursor < urls.length) {
    const index = cursor++;
    results[index] = await inspect(urls[index]);
  }
}

await Promise.all(
  Array.from({ length: Math.min(concurrency, urls.length) }, () => worker())
);

const order = ["dead", "error", "unstable", "protected", "ok"];
const buckets = Object.fromEntries(order.map((key) => [key, []]));
for (const result of results) buckets[result.result].push(result);

const icon = { dead: "✗", error: "?", unstable: "!", protected: "⚑", ok: "✓" };
const report = [
  "# Link check report",
  "",
  `- 生成时间：${new Date().toISOString()}`,
  `- 数据版本：${data.updated}`,
  `- 唯一链接：${urls.length}`,
  ...order.map((key) => `- ${key}: ${buckets[key].length}`),
  "",
  "> 403/429 通常只是站点拒绝自动抓取，不代表链接失效。超时同样可能是网络或地域限制。",
  ""
];

for (const key of ["dead", "error", "unstable", "protected"]) {
  if (buckets[key].length === 0) continue;
  report.push(`## ${key} (${buckets[key].length})`, "");
  for (const result of buckets[key]) {
    report.push(
      `- ${icon[key]} ${result.url}${result.status ? ` — HTTP ${result.status}` : ""} — ${result.detail}`
    );
    for (const ref of refs.get(result.url) ?? []) report.push(`  - ${ref}`);
  }
  report.push("");
}

await mkdir(path.join(ROOT, "reports"), { recursive: true });
await writeFile(path.join(ROOT, "reports", "link-check.md"), report.join("\n"), "utf8");
await writeFile(
  path.join(ROOT, "reports", "link-check.json"),
  JSON.stringify({ generatedAt: new Date().toISOString(), results }, null, 2),
  "utf8"
);

console.log(`链接检查完成：${urls.length} 个唯一链接`);
for (const key of order) console.log(`  ${key}: ${buckets[key].length}`);
console.log("报告：reports/link-check.md");

const failed = buckets.dead.length > 0 || (strict && (buckets.error.length > 0 || buckets.unstable.length > 0));
const reachable = buckets.ok.length + buckets.protected.length;

if (urls.length > 0 && reachable === 0) {
  console.error("✗ 所有请求都失败或超时：当前环境可能没有可用的外部网络，报告不可作为链接失效的依据。");
  process.exit(1);
}

if (failed) process.exit(1);
