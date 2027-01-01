import { readFile } from "node:fs/promises";
import path from "node:path";

export const ROOT = process.cwd();

export const RIGHTS = {
  licensed: { icon: "🟢", label: "明确授权" },
  official: { icon: "🟢", label: "官方运营" },
  "open-assets": { icon: "🟢", label: "开放素材" },
  "open-code": { icon: "🟡", label: "仅代码开源" },
  freeware: { icon: "🟢", label: "官方免费" },
  shareware: { icon: "🟢", label: "共享软件" },
  fan: { icon: "🟡", label: "社区项目" },
  archive: { icon: "🟠", label: "档案 / 第三方" },
  unclear: { icon: "🔴", label: "待核实" }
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

export const CATEGORIES = {
  licensed: {
    title: "有明确授权",
    intro:
      "权利人直接许可的社区运营项目。授权范围、地区与期限以其公开声明和用户协议为准。"
  },
  open: {
    title: "开放素材重建",
    intro:
      "使用权利人公开为 CC0、freeware 或其他开放许可的素材/代码重建。代码与素材的许可仍要分开看。"
  },
  official: {
    title: "官方重启",
    intro:
      "由原厂商或接手运营方正式恢复的项目。它们通常需要付费或使用官方商店，而不是粉丝私服。"
  },
  community: {
    title: "社区重建",
    intro:
      "与权利人没有隶属关系的粉丝项目。服务器/启动器代码开源并不意味着游戏客户端、美术或商标已获授权，请按所在地区法律自行判断。"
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
  const lines = [`**${meta.icon} ${meta.label}**`];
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

export function stats(data) {
  const online = data.entries.filter((e) => e.section === "online");
  const shutdown = data.entries.filter((e) => e.section === "shutdown");
  const byKind = (kind) => online.filter((e) => e.kind === kind).length;
  const byCategory = (category) =>
    shutdown.filter((e) => e.category === category).length;
  const browser = data.entries.filter(
    (e) => e.kind !== "tool" && String(e.access).includes("浏览器")
  ).length;

  return {
    total: data.entries.length,
    online: online.length,
    platforms: byKind("platform"),
    games: byKind("game"),
    tools: byKind("tool"),
    shutdown: shutdown.length,
    licensed: byCategory("licensed"),
    open: byCategory("open"),
    official: byCategory("official"),
    community: byCategory("community"),
    browser
  };
}

export function statsMd(data) {
  const s = stats(data);
  return [
    `- 共 **${s.total}** 条：线上即玩 **${s.online}** 条（平台 ${s.platforms}、单款 ${s.games}、工具 ${s.tools}），停服重建 **${s.shutdown}** 条（明确授权 ${s.licensed}、开放素材 ${s.open}、官方重启 ${s.official}、社区重建 ${s.community}）。`,
    `- 其中 **${s.browser}** 条可以直接在浏览器中运行或游玩（含网页入口与网页客户端）。`,
    `- 最近复核：**${data.updated}**。状态会变化，请以项目官网为准。`
  ].join("\n");
}

export function featuredMd(data) {
  const rows = data.entries.filter((e) => e.featured).map((e) => {
    const type =
      e.section === "online"
        ? `线上 · ${e.kind === "game" ? "游戏" : e.kind === "tool" ? "工具" : "平台"}`
        : `停服 · ${CATEGORIES[e.category]?.title ?? e.category}`;
    const link = firstLink(e);
    return `| ${type} | **${esc(e.name)}** | ${esc(e.summary)} | [${esc(link.label)}](${link.url}) |`;
  });
  return [
    "| 类型 | 名称 | 看点 | 入口 |",
    "| --- | --- | --- | --- |",
    ...rows
  ].join("\n");
}

export function playNowMd(data) {
  const online = data.entries.filter((e) => e.section === "online");
  const platform = online.filter((e) => e.kind === "platform");
  const games = online.filter((e) => e.kind === "game");
  const tools = online.filter((e) => e.kind === "tool");

  const platformRows = platform.map(
    (e) =>
      `| **${esc(e.name)}** | ${onlineSummary(e)} | ${rightsMd(e)} | ${linksMd(e.links)} |`
  );
  const gameRows = games.map(
    (e) =>
      `| ${onlineGameTitle(e)} | ${yearRange(e)} | ${onlineSummary(e)} | ${rightsMd(e)} | ${linksMd(e.links)} |`
  );
  const toolRows = tools.map(
    (e) =>
      `| **${esc(e.name)}** | ${onlineSummary(e)} | ${rightsMd(e)} | ${linksMd(e.links)} |`
  );

  return `# 线上即玩：怀旧游戏、门户与档案

> 自动生成自 [data/entries.json](../data/entries.json)。请修改数据后运行 \`npm run build\`，不要直接编辑本文件。

线上即玩的定义是：**打开网页或安装一个小工具即可开始**，不需要自己寻找、搭建或修补一套停服游戏的服务器。这里既有单款游戏，也有能继续玩到大量旧游戏的门户、档案和模拟器。

## 先读这一页

- **平台/档案** 是入口型资源，一个站点里有很多游戏；平台合法不等于平台上的每一款游戏都获得再分发授权。
- **单款游戏** 是能明确指向某个作品的入口；优先选择有 freeware、shareware、官方授权或公开素材依据的版本。
- **工具** 只负责运行旧内容，不提供游戏；Ruffle 和 Flashpoint 都不会自动让内容变成可自由复制的作品。
- 标记体系、权利分层和收录标准见 [docs/criteria.md](../docs/criteria.md) 与 [docs/licensing.md](../docs/licensing.md)。

## 一、先选入口：游戏门户与在线档案

| 平台 | 内容与注意 | 权利 / 来源 | 入口 |
| --- | --- | --- | --- |
${platformRows.join("\n")}

## 二、单款游戏

| 游戏 | 年代 | 简介与注意 | 权利 / 来源 | 入口 |
| --- | --- | --- | --- | --- |
${gameRows.join("\n")}

## 三、需要安装的工具

| 工具 | 作用与注意 | 授权 | 入口 |
| --- | --- | --- | --- |
${toolRows.join("\n")}

## 使用建议

1. 先试 **ScummWEB** 或 Internet Archive 的浏览器版本，确认自己能接受旧操作和模拟器延迟。
2. 想找特定作品时，先看它是否有官方免费版本；例如 Revolution 的几款冒险游戏可以直接从 ScummVM 下载。
3. 不要为了“激活”一个免费旧游戏而安装破解补丁、修改器或来源不明的浏览器扩展。
4. 第三方聚合站的广告、跳转和下载按钮不一定指向原始游戏；优先从官方或项目自己的域名下载。
5. 如果只是怀旧 Flash 内容，先装 **Ruffle**，再访问仍保留旧内容的官方门户；不要从下载站获取已停止维护的 Flash Player。

## 相关页面

- [停服游戏：重建与获取路径](./revived.md)
- [观察名单：等待核实的项目](./watchlist.md)
- [收录标准与权利分层](../docs/criteria.md)
- [许可与第三方权利](../docs/licensing.md)

---

最后复核：**${data.updated}**。本页是入口索引，不是对任何第三方内容的授权或安全审计。
`;
}

export function revivedMd(data) {
  const shutdown = data.entries.filter((e) => e.section === "shutdown");
  const order = ["licensed", "open", "official", "community"];
  const sections = order.map((category, index) => {
    const entries = shutdown.filter((e) => e.category === category);
    const rows = entries.map(
      (e) =>
        `| ${gameCell(e)} | ${projectCell(e)} | ${esc(STATUS[e.status] ?? e.status)} | ${accessCell(e)} | ${rightsMd(e)} | ${linksMd(e.links)} |`
    );
    const numeral = ["一", "二", "三", "四"][index];
    return `## ${numeral}、${CATEGORIES[category].title}

${CATEGORIES[category].intro}

| 游戏（原停服） | 项目与说明 | 状态 | 获取 | 权利 / 代码 | 入口 |
| --- | --- | --- | --- | --- | --- |
${rows.join("\n")}
`;
  });

  return `# 停服游戏：重建、资源与获取路径

> 自动生成自 [data/entries.json](../data/entries.json)。请修改数据后运行 \`npm run build\`，不要直接编辑本文件。

这一页只收**已经停止官方服务、又被重新做出来**的游戏。它是“获取路径索引”：大多数项目需要你下载它们自己的启动器，或者自备原版客户端，本仓库不托管安装包。

## 先读这一页

- **有明确授权**：权利方直接许可。目前最明确的代表是 Homecoming。
- **开放素材/代码**：权利人公开了素材或服务器代码。注意“服务器代码开源”与“游戏客户端/美术可用”是两件事。
- **官方重启**：原厂商或接手运营方自己重启。它们可能是付费买断，也可能只在部分平台可用。
- **社区重建**：没有隶属关系的粉丝项目。它们保存了游戏文化，但法律状态取决于地区、权利人态度和具体行为；本仓库只记录，不替代法律意见。
- 有些项目需要**自备原版客户端**；有些项目的启动器会替你下载客户端。请不要从网盘、论坛附件或“整合包”获取来源不明的客户端。
- 标记体系见 [docs/criteria.md](../docs/criteria.md)。

## 入口速查

- 想直接下载、少折腾：优先看**官方重启**和**项目启动器提供客户端**的条目。
- 想研究逆向工程或学习搭建：优先看标记为**仅代码开源**的服务器项目，例如 Bezgelor、MHServerEmu、Oxide、OpenRSC、OpenFusion。
- 想找法律基础更清楚的项目：优先看**明确授权**、**开放素材**，以及使用 freeware/shareware 的线上条目。
- 正在测试或暂时不可玩的：New Foundations 目前是 Alpha 测试阶段；SWGEmu Finalizer 已于 2026-12-31 关闭，由 New Foundations 接续 Pre-CU 社区。

${sections.join("\n")}

## 下载前请检查

1. 只从项目官网、官方 GitHub/GitLab 或官方社区给出的链接下载。
2. 有 APK/EXE 且不在应用商店分发时，尽量核对项目公布的 SHA-256；没有校验值的，至少只从官方域名下载。
3. 不要复用原游戏的邮箱/密码；停服游戏的原账号数据库通常不复存在。
4. 页面出现“购买水晶”“付费 VIP”“代充”等商业化入口时，先确认项目是否有权运营；本仓库会把相关风险写进条目。
5. 权利人会改变态度，项目也可能关闭服务器；收藏本页不等于长期可用承诺。

## 相关页面

- [线上即玩：怀旧游戏、门户与档案](./play-now.md)
- [观察名单：等待核实的项目](./watchlist.md)
- [收录标准与权利分层](../docs/criteria.md)
- [许可与第三方权利](../docs/licensing.md)

---

最后复核：**${data.updated}**。本页不托管任何客户端、ROM、安装包或服务器地址。
`;
}
