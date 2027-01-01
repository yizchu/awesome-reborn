import { readEntries, RIGHTS, STATUS, CLIENTS, CATEGORIES } from "./lib.mjs";

const data = await readEntries();
const errors = [];
const ids = new Set();
const allowedSections = new Set(["online", "github", "shutdown", "website", "app"]);
const allowedKinds = new Set(["platform", "game"]);
const allowedCategories = new Set(Object.keys(CATEGORIES));
const allowedGithubCategories = new Set([
  "browser",
  "engine-remake",
  "mod",
  "rom-hack",
  "fan-game",
  "tool"
]);
const allowedStatuses = new Set(Object.keys(STATUS));
const allowedClients = new Set(Object.keys(CLIENTS));
const allowedRights = new Set(Object.keys(RIGHTS));

function fail(id, message) {
  errors.push(`${id}: ${message}`);
}

function nonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

if (data.schema !== 1) errors.push("根对象 schema 必须为 1");
if (!/^\d{4}-\d{2}-\d{2}$/.test(data.updated)) {
  errors.push("根对象 updated 必须是 YYYY-MM-DD");
}
if (!Array.isArray(data.entries) || data.entries.length === 0) {
  errors.push("entries 必须是非空数组");
}

for (const e of data.entries ?? []) {
  const id = e.id || "(缺少 id)";

  if (!nonEmptyString(e.id)) fail(id, "id 不能为空");
  if (ids.has(e.id)) fail(id, "id 重复");
  ids.add(e.id);

  if (!allowedSections.has(e.section)) fail(id, `section 非法：${e.section}`);
  if (!allowedStatuses.has(e.status)) fail(id, `status 非法：${e.status}`);
  if (!allowedRights.has(e.rights)) fail(id, `rights 非法：${e.rights}`);
  if (!allowedClients.has(e.client)) fail(id, `client 非法：${e.client}`);
  if (!nonEmptyString(e.name)) fail(id, "name 不能为空");
  if (!nonEmptyString(e.summary)) fail(id, "summary 不能为空");
  if (!nonEmptyString(e.access)) fail(id, "access 不能为空");
  if (!nonEmptyString(e.rights_note)) fail(id, "rights_note 不能为空");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewed ?? "")) {
    fail(id, "reviewed 必须是 YYYY-MM-DD");
  }
  if (!Array.isArray(e.links) || e.links.length === 0) {
    fail(id, "links 必须是非空数组");
    continue;
  }

  const labels = new Set();
  for (const link of e.links) {
    if (!nonEmptyString(link.label)) fail(id, "link.label 不能为空");
    if (!isUrl(link.url)) fail(id, `link.url 非法：${link.url}`);
    if (labels.has(link.label)) fail(id, `link.label 重复：${link.label}`);
    labels.add(link.label);
  }

  if (e.section === "online") {
    if (!allowedKinds.has(e.kind)) fail(id, `kind 非法：${e.kind}`);
    if (e.kind === "game") {
      if (!Number.isInteger(e.release_year)) {
        fail(id, "线上游戏必须提供整数 release_year");
      }
      if (!nonEmptyString(e.original_name)) {
        fail(id, "线上游戏必须提供 original_name");
      }
    }
    if (e.category !== undefined) fail(id, "线上条目不应包含 category");
  }

  if (e.section === "shutdown") {
    if (!allowedCategories.has(e.category)) {
      fail(id, `category 非法：${e.category}`);
    }
    if (!nonEmptyString(e.game)) fail(id, "停服条目必须提供 game");
    if (!nonEmptyString(e.original_name)) {
      fail(id, "停服条目必须提供 original_name");
    }
    if (!Number.isInteger(e.release_year)) {
      fail(id, "停服条目必须提供整数 release_year");
    }
    if (!Number.isInteger(e.shutdown_year)) {
      fail(id, "停服条目必须提供整数 shutdown_year");
    }
    if (
      Number.isInteger(e.release_year) &&
      Number.isInteger(e.shutdown_year) &&
      e.shutdown_year < e.release_year
    ) {
      fail(id, "shutdown_year 不能早于 release_year");
    }
    if (e.kind !== undefined) fail(id, "停服条目不应包含 kind");
  }

  if (e.section === "github") {
    if (!allowedGithubCategories.has(e.category)) {
      fail(id, `GitHub 项目 category 非法：${e.category}`);
    }
    if (!nonEmptyString(e.game)) fail(id, "GitHub 项目必须提供 game");
    if (!nonEmptyString(e.original_name)) {
      fail(id, "GitHub 项目必须提供 original_name");
    }
    if (!Number.isInteger(e.release_year)) {
      fail(id, "GitHub 项目必须提供整数 release_year");
    }
    if (e.kind !== undefined) fail(id, "GitHub 项目不应包含 kind");
    try {
      if (!new URL(e.links[0].url).hostname.endsWith("github.com")) {
        fail(id, "GitHub 项目的主链接必须指向 github.com");
      }
    } catch {
      // URL 本身已经在通用链接校验里报过
    }
  }

  if (e.section === "website" || e.section === "app") {
    if (!nonEmptyString(e.original_name)) {
      fail(id, "网站/应用条目必须提供 original_name");
    }
    if (!Number.isInteger(e.release_year)) {
      fail(id, "网站/应用条目必须提供整数 release_year");
    }
    if (!Number.isInteger(e.shutdown_year)) {
      fail(id, "网站/应用条目必须提供整数 shutdown_year");
    }
    if (
      Number.isInteger(e.release_year) &&
      Number.isInteger(e.shutdown_year) &&
      e.shutdown_year < e.release_year
    ) {
      fail(id, "shutdown_year 不能早于 release_year");
    }
    if (e.kind !== undefined) fail(id, "网站/应用条目不应包含 kind");
    if (e.category !== undefined) fail(id, "网站/应用条目不应包含 category");
    if (e.game !== undefined) fail(id, "网站/应用条目不应包含 game");
  }
}

if (errors.length > 0) {
  console.error("✗ 数据校验失败：");
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(`✓ 数据校验通过：${data.entries.length} 条。`);
