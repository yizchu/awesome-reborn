import { readFile } from "node:fs/promises";
import path from "node:path";

export const ROOT = process.cwd();

export const RIGHTS = {
  licensed: { label: "明确授权" },
  official: { label: "官方运营" },
  "open-assets": { label: "开放素材" },
  "open-code": { label: "仅代码开源" },
  freeware: { label: "官方免费" },
  shareware: { label: "共享软件" },
  fan: { label: "社区项目" },
  archive: { label: "档案 / 第三方" },
  unclear: { label: "待核实" }
};

export const STATUS = {
  live: "在线",
  beta: "测试中",
  alpha: "Alpha",
  preserved: "已保存",
  "self-host": "可自建"
};

export const CLIENTS = {
  none: "无需原始客户端",
  launcher: "项目启动器提供",
  "own-client": "需自备原版客户端",
  "project-download": "项目提供下载"
};

export const GITHUB_TYPES = {
  browser: "浏览器移植",
  "engine-remake": "引擎重制",
  mod: "MOD",
  "rom-hack": "ROM 修改",
  "fan-game": "同人游戏",
  tool: "工具"
};

export const CATEGORIES = {
  licensed: {
    title: "有明确授权",
    intro:
      "权利方点头同意过的项目。能玩不代表能随便转载，具体还要看它们的协议。"
  },
  open: {
    title: "开放素材重建",
    intro:
      "用了权利方公开出来的美术、内容或代码。注意：代码开源不等于游戏素材也能用。"
  },
  official: {
    title: "官方重启",
    intro:
      "原厂或者接手运营的公司自己重新开的服。一般走官方渠道，有的要买断。"
  },
  community: {
    title: "社区项目",
    intro:
      "粉丝自己做的，和权利方没关系。能玩，但服务器可能随时关，法律风险也要自己判断。"
  }
};

export async function readEntries() {
  const raw = await readFile(path.join(ROOT, "data", "entries.json"), "utf8");
  return JSON.parse(raw);
}

export function esc(value) {
  return String(value ?? "")
    .replaceAll("\\", "\\\\")
    .replaceAll("|", "\\|")
    .replaceAll("\r", "")
    .replaceAll("\n", "<br>");
}

export function linksMd(links) {
  return links.map(({ label, url }) => `[${esc(label)}](${url})`).join(" · ");
}

export function firstLink(e) {
  return e.links[0];
}

export function rightsMd(e) {
  const meta = RIGHTS[e.rights] ?? RIGHTS.unclear;
  const lines = [`**${meta.label}**`];
  if (e.rights_note) lines.push(esc(e.rights_note));
  if (e.code_license) lines.push(`<sub>代码：${esc(e.code_license)}</sub>`);
  return lines.join("<br>");
}

export function yearRange(e) {
  if (!e.release_year) return "—";
  if (e.shutdown_year) return `${e.release_year}–${e.shutdown_year}`;
  return String(e.release_year);
}

export function onlineGameTitle(e) {
  const original =
    e.original_name && e.original_name !== e.name
      ? `<br><sub>${esc(e.original_name)}</sub>`
      : "";
  return `**${esc(e.name)}**${original}`;
}

export function onlineSummary(e) {
  return `${esc(e.summary)}${e.caution ? `<br>⚠️ ${esc(e.caution)}` : ""}`;
}

export function projectCell(e) {
  const caution = e.caution ? `<br>⚠️ ${esc(e.caution)}` : "";
  return `**${esc(e.name)}**<br>${esc(e.summary)}${caution}`;
}

export function gameCell(e) {
  const original =
    e.original_name && e.original_name !== e.game
      ? `<br><sub>${esc(e.original_name)}</sub>`
      : "";
  return `**${esc(e.game)}**${original}<br><sub>${yearRange(e)}</sub>`;
}

export function accessCell(e) {
  return `${esc(e.access)}<br><sub>${esc(CLIENTS[e.client] ?? e.client)}</sub>`;
}

function sourceTag(e) {
  const tag = RIGHTS[e.rights] ?? RIGHTS.unclear;
  return tag.label;
}

function onlineNameCell(e) {
  const link = firstLink(e);
  if (e.section === "github") {
    const details = [esc(e.game)];
    const type = GITHUB_TYPES[e.category];
    if (type) details.push(esc(type));
    return `[${esc(e.name)}](${link.url})<br><sub>${details.join(" · ")}</sub>`;
  }
  const original =
    e.original_name && !e.name.includes(e.original_name)
      ? `<br><sub>${esc(e.original_name)}</sub>`
      : "";
  return `[${esc(e.name)}](${link.url})${original}`;
}

function onlineTable(entries, firstHeader) {
  const rows = entries.map((e) => {
    return `| ${onlineNameCell(e)} | ${esc(STATUS[e.status] ?? e.status)} | ${esc(e.access)} | ${sourceTag(e)} | ${e.reviewed} |`;
  });
  return `| ${firstHeader} | 状态 | 获取 | 来源 | 最后上传 |
| --- | --- | --- | --- | --- |
${rows.join("\n")}`;
}

function shutdownTable(entries) {
  const rows = entries.map((e) => {
    const link = firstLink(e);
    return `| **${esc(e.game)}** | [${esc(e.name)}](${link.url}) | ${esc(STATUS[e.status] ?? e.status)} | ${esc(e.access)} | ${sourceTag(e)} | ${e.reviewed} |`;
  });
  return `| 名称 | 项目 | 状态 | 获取 | 来源 | 最后上传 |
| --- | --- | --- | --- | --- | --- |
${rows.join("\n")}`;
}

function serviceTable(entries) {
  const rows = entries.map((e) => {
    const link = firstLink(e);
    return `| **${esc(e.original_name)}** | [${esc(e.name)}](${link.url}) | ${esc(STATUS[e.status] ?? e.status)} | ${esc(e.access)} | ${sourceTag(e)} | ${e.reviewed} |`;
  });
  return `| 名称 | 项目 | 状态 | 获取 | 来源 | 最后上传 |
| --- | --- | --- | --- | --- | --- |
${rows.join("\n")}`;
}

export function awesomeListMd(data) {
  const online = data.entries.filter((e) => e.section === "online");
  const github = data.entries.filter((e) => e.section === "github");
  const shutdown = data.entries.filter((e) => e.section === "shutdown");
  const websites = data.entries.filter((e) => e.section === "website");
  const apps = data.entries.filter((e) => e.section === "app");
  const platform = online.filter((e) => e.kind === "platform");
  const games = online.filter((e) => e.kind === "game");
  const githubGames = github.filter((e) => e.category !== "tool");
  const githubTools = github.filter((e) => e.category === "tool");
  const onlineEntries = [...platform, ...games, ...githubGames];
  const appEntries = [...apps, ...githubTools];

  return `## 线上即玩

${onlineTable(onlineEntries, "名称")}

## 停运复活

${shutdownTable(shutdown)}

## 网站重建

${serviceTable(websites)}

## 应用重制

${serviceTable(appEntries)}`;
}

export function playNowMd(data) {
  const online = data.entries.filter((e) => e.section === "online");
  const platform = online.filter((e) => e.kind === "platform");
  const games = online.filter((e) => e.kind === "game");

  const platformRows = platform.map(
    (e) =>
      `| **${esc(e.name)}** | ${onlineSummary(e)} | ${rightsMd(e)} | ${linksMd(e.links)} |`
  );
  const gameRows = games.map(
    (e) =>
      `| ${onlineGameTitle(e)} | ${yearRange(e)} | ${onlineSummary(e)} | ${rightsMd(e)} | ${linksMd(e.links)} |`
  );

  return `# 线上即玩：打开就能玩的旧游戏

> 自动生成自 [data/entries.json](../data/entries.json)。请修改数据后运行 \`npm run build\`，不要直接编辑本文件。

这里的东西不用你自己搭服务器，浏览器里打开就能玩。既有单款游戏，也有能玩到一大堆旧游戏的门户和档案馆。

## 先看这几句

- **游戏站/档案** 是一个站里有很多游戏。站点能上，不代表站里每个游戏都能随便转载。
- **单款游戏** 直接指向一个作品。优先选 freeware、shareware、有官方授权或者素材公开的版本。
- 免责声明和标签说明见 [docs/criteria.md](../docs/criteria.md)。

## 一、游戏站和在线档案

| 平台 | 内容与注意 | 权利 / 来源 | 入口 |
| --- | --- | --- | --- |
${platformRows.join("\n")}

## 二、单款游戏

| 名称 | 年代 | 简介与注意 | 权利 / 来源 | 入口 |
| --- | --- | --- | --- | --- |
${gameRows.join("\n")}

## 几句实在话

1. 先试 **ScummWEB** 或者 Internet Archive 的浏览器版。旧操作、加载慢，能接受再往下玩。
2. 找特定游戏时，先看有没有官方免费版。比如 Revolution 那几款冒险游戏，ScummVM 上就能直接下。
3. 别为了“激活”一个免费旧游戏去装破解补丁、修改器，或者来路不明的浏览器扩展。
4. 聚合站的广告、跳转和“下载”按钮不一定真指向原游戏。能从官网或项目自己的域名下，就从那里下。

## 相关页面

- [停服游戏：还能去哪玩](./revived.md)
- [观察名单：还没核实的项目](./watchlist.md)
- [免责声明与标签说明](../docs/criteria.md)

---

最后上传：**${data.updated}**。这里只是指路，不替任何第三方项目做担保。
`;
}

export function revivedMd(data) {
  const shutdown = data.entries.filter((e) => e.section === "shutdown");
  const rows = shutdown.map(
    (e) =>
      `| ${gameCell(e)} | ${projectCell(e)} | ${esc(STATUS[e.status] ?? e.status)} | ${accessCell(e)} | ${rightsMd(e)} | ${linksMd(e.links)} |`
  );

  return `# 停服游戏：还能去哪玩

> 自动生成自 [data/entries.json](../data/entries.json)。请修改数据后运行 \`npm run build\`，不要直接编辑本文件。

这里只收官方已经关服、后来又被做出来的游戏。大部分要下载它自己的启动器，或者自己准备原版客户端。我们不存安装包。

## 先看这几句

- **有明确授权**：权利方点头了。现在最确定的是 Homecoming。
- **开放素材/代码**：权利方公开了美术或服务器代码。注意，“服务器代码开源”和“游戏客户端/美术能用”是两回事。
- **官方重启**：原厂或接手的人自己重开。有的要买，有的只在部分平台能玩。
- **社区项目**：玩家自己做的，和权利方没关系。它保存了老游戏，但能撑多久、会不会有法律问题，都要看地区和权利人的态度。这里只记录，不替你判断合法不合法。
- 有的项目要**自己准备原版客户端**，有的启动器会帮你下。别从网盘、论坛附件或者“整合包”里捡来源不明的客户端。
- 标签和免责声明见 [docs/criteria.md](../docs/criteria.md)。

## 先看这里

- 想少折腾：先看**官方重启**，以及**启动器自带客户端**的条目。
- 想研究或自己搭：先看标了**仅代码开源**的，比如 Bezgelor、MHServerEmu、Oxide、OpenRSC、OpenFusion。
- 想找来源更清楚的：先看**有明确授权**、**开放素材**，以及线上用 freeware/shareware 的。
- 还在测试、暂时玩不了的：New Foundations 现在还是 Alpha；SWGEmu Finalizer 已于 2026-12-31 关闭，Pre-CU 社区由 New Foundations 接着做。

## 项目列表

| 名称 | 项目与说明 | 状态 | 获取 | 权利 / 代码 | 入口 |
| --- | --- | --- | --- | --- | --- |
${rows.join("\n")}

## 下载前，注意这几件事

1. 只从项目官网、官方 GitHub/GitLab 或官方社区给的链接下载。
2. 有 APK/EXE，又不在应用商店里，尽量对一下项目公布的 SHA-256。没有校验值的，至少只从官方域名下。
3. 别拿原游戏的邮箱和密码去注册。停服游戏的老账号库一般早没了。
4. 页面出现“买水晶”“付费 VIP”“代充”这类入口时，先搞清楚项目有没有权运营。相关风险我们会写进条目。
5. 权利人可能改主意，项目也可能关服。收藏这个页面，不代表它一直能用。

## 相关页面

- [线上即玩：打开就能玩的旧游戏](./play-now.md)
- [观察名单：还没核实的项目](./watchlist.md)
- [免责声明与标签说明](../docs/criteria.md)

---

最后上传：**${data.updated}**。这里不存任何客户端、ROM、安装包或服务器地址。
`;
}
