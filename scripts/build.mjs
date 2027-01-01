import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import {
  ROOT,
  readEntries,
  statsMd,
  featuredMd,
  playNowMd,
  revivedMd
} from "./lib.mjs";

const checkOnly = process.argv.includes("--check");

function replaceSection(text, startMarker, endMarker, body) {
  const start = text.indexOf(startMarker);
  const end = text.indexOf(endMarker);
  if (start === -1 || end === -1 || end < start) {
    throw new Error(`找不到标记 ${startMarker} / ${endMarker}`);
  }
  return (
    text.slice(0, start + startMarker.length) +
    "\n" +
    body +
    "\n" +
    text.slice(end)
  );
}

async function writeOrCheck(relativePath, nextContent) {
  const file = path.join(ROOT, relativePath);
  let current = null;
  try {
    current = await readFile(file, "utf8");
  } catch {
    current = null;
  }

  if (checkOnly) {
    if (current !== nextContent) {
      console.error(`✗ 生成文件不一致：${relativePath}`);
      console.error("  请运行 npm run build 后再提交。");
      return false;
    }
    console.log(`✓ 已同步：${relativePath}`);
    return true;
  }

  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, nextContent, "utf8");
  console.log(`✓ 已生成：${relativePath}`);
  return true;
}

const data = await readEntries();
let ok = true;

ok = (await writeOrCheck("games/play-now.md", playNowMd(data))) && ok;
ok = (await writeOrCheck("games/revived.md", revivedMd(data))) && ok;

const readmePath = path.join(ROOT, "README.md");
let readme;
try {
  readme = await readFile(readmePath, "utf8");
} catch {
  readme = null;
}

if (readme === null) {
  console.error("✗ 找不到 README.md；请先创建带标记的 README。");
  ok = false;
} else {
  const nextReadme = replaceSection(
    replaceSection(
      readme,
      "<!-- STATS:START -->",
      "<!-- STATS:END -->",
      statsMd(data)
    ),
    "<!-- FEATURED:START -->",
    "<!-- FEATURED:END -->",
    featuredMd(data)
  );

  if (checkOnly) {
    if (readme !== nextReadme) {
      console.error("✗ README.md 的自动区块未同步。请运行 npm run build。");
      ok = false;
    } else {
      console.log("✓ 已同步：README.md");
    }
  } else {
    await writeFile(readmePath, nextReadme, "utf8");
    console.log("✓ 已更新：README.md");
  }
}

if (!ok) process.exit(1);
