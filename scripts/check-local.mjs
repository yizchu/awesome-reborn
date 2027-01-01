import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const targets = [
  "README.md",
  "CONTRIBUTING.md",
  "DISCLAIMER.md",
  "SECURITY.md",
  "docs",
  "games"
];

async function walk(relativePath) {
  const absolutePath = path.join(ROOT, relativePath);
  const info = await stat(absolutePath);
  if (info.isFile()) {
    return relativePath.endsWith(".md") ? [absolutePath] : [];
  }
  const entries = await readdir(absolutePath, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const child = path.join(relativePath, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(child)));
    else if (entry.name.endsWith(".md")) files.push(path.join(ROOT, child));
  }
  return files;
}

const files = (await Promise.all(targets.map(walk))).flat();
const broken = [];
let checked = 0;

for (const file of files) {
  const text = (await readFile(file, "utf8")).replace(/```[\s\S]*?```/g, "");
  const pattern = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  for (const match of text.matchAll(pattern)) {
    let target = match[1].trim();
    if (target.startsWith("<") && target.endsWith(">")) {
      target = target.slice(1, -1);
    }
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const withoutAnchor = target.split("#")[0];
    if (!withoutAnchor) continue;
    checked += 1;
    const resolved = path.resolve(path.dirname(file), decodeURIComponent(withoutAnchor));
    try {
      await stat(resolved);
    } catch {
      broken.push(`${path.relative(ROOT, file)} -> ${target}`);
    }
  }
}

if (broken.length > 0) {
  console.error("✗ 发现失效的本地 Markdown 链接：");
  for (const item of broken) console.error(`  - ${item}`);
  process.exit(1);
}

console.log(`✓ 本地 Markdown 链接通过：${checked} 个，覆盖 ${files.length} 个文件。`);
