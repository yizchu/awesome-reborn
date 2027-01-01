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
  fan: { icon: "🟡", label: "粉丝项目" },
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
    title: "社区重建",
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
    `- 现在一共 **${s.total}** 条：能在线玩的 **${s.online}** 条（网站 ${s.platforms}、单款游戏 ${s.games}、工具 ${s.tools}），停服后重开的 **${s.shutdown}** 条（有授权 ${s.licensed}、开放素材 ${s.open}、官方重启 ${s.official}、粉丝项目 ${s.community}）。`,
    `- 其中 **${s.browser}** 条能用浏览器打开（包括网页入口和网页客户端）。`,
    `- 最近核对：**${data.updated}**。项目状态会变，以官网为准。`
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
    "| 类型 | 名称 | 一句话 | 入口 |",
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

  return `# 线上即玩：打开就能玩的旧游戏

> 自动生成自 [data/entries.json](../data/entries.json)。请修改数据后运行 \`npm run build\`，不要直接编辑本文件。

这里的东西不用你自己搭服务器，打开网页或者装个小工具就能玩。既有单款游戏，也有能玩到一大堆旧游戏的门户、档案馆和模拟器。

## 先看这几句

- **游戏站/档案** 是一个站里有很多游戏。站点能上，不代表站里每个游戏都能随便转载。
- **单款游戏** 直接指向一个作品。优先选 freeware、shareware、有官方授权或者素材公开的版本。
- **工具** 只是帮你运行旧内容，不提供游戏。Ruffle 和 Flashpoint 不会让游戏自动变成“随便复制”的东西。
- 标签怎么来的、为什么这么标，见 [docs/criteria.md](../docs/criteria.md) 和 [docs/licensing.md](../docs/licensing.md)。

## 一、游戏站和在线档案

| 平台 | 内容与注意 | 权利 / 来源 | 入口 |
| --- | --- | --- | --- |
${platformRows.join("\n")}

## 二、单款游戏

| 游戏 | 年代 | 简介与注意 | 权利 / 来源 | 入口 |
| --- | --- | --- | --- | --- |
${gameRows.join("\n")}

## 三、要先装的工具

| 工具 | 作用与注意 | 授权 | 入口 |
| --- | --- | --- | --- |
${toolRows.join("\n")}

## 几句实在话

1. 先试 **ScummWEB** 或者 Internet Archive 的浏览器版。旧操作、加载慢，能接受再往下玩。
2. 找特定游戏时，先看有没有官方免费版。比如 Revolution 那几款冒险游戏，ScummVM 上就能直接下。
3. 别为了“激活”一个免费旧游戏去装破解补丁、修改器，或者来路不明的浏览器扩展。
4. 聚合站的广告、跳转和“下载”按钮不一定真指向原游戏。能从官网或项目自己的域名下，就从那里下。
5. 只想怀旧 Flash 的话，先装 **Ruffle**，再去还留着旧内容的官方站点。别去下载站找早就停更的 Flash Player。

## 相关页面

- [停服游戏：还能去哪玩](./revived.md)
- [观察名单：还没核实的项目](./watchlist.md)
- [收录标准](../docs/criteria.md)
- [许可和第三方权利](../docs/licensing.md)

---

最近核对：**${data.updated}**。这里只是指路，不替任何第三方项目做担保。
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

  return `# 停服游戏：还能去哪玩

> 自动生成自 [data/entries.json](../data/entries.json)。请修改数据后运行 \`npm run build\`，不要直接编辑本文件。

这里只收官方已经关服、后来又被做出来的游戏。大部分要下载它自己的启动器，或者自己准备原版客户端。我们不存安装包。

## 先看这几句

- **有明确授权**：权利方点头了。现在最确定的是 Homecoming。
- **开放素材/代码**：权利方公开了美术或服务器代码。注意，“服务器代码开源”和“游戏客户端/美术能用”是两回事。
- **官方重启**：原厂或接手的人自己重开。有的要买，有的只在部分平台能玩。
- **社区重建**：粉丝自己做的，和权利方没关系。它保存了老游戏，但能撑多久、会不会有法律问题，都要看地区和权利人的态度。这里只记录，不替你判断合法不合法。
- 有的项目要**自己准备原版客户端**，有的启动器会帮你下。别从网盘、论坛附件或者“整合包”里捡来源不明的客户端。
- 标签说明见 [docs/criteria.md](../docs/criteria.md)。

## 先看这里

- 想少折腾：先看**官方重启**，以及**启动器自带客户端**的条目。
- 想研究或自己搭：先看标了**仅代码开源**的，比如 Bezgelor、MHServerEmu、Oxide、OpenRSC、OpenFusion。
- 想找来源更清楚的：先看**有明确授权**、**开放素材**，以及线上用 freeware/shareware 的。
- 还在测试、暂时玩不了的：New Foundations 现在还是 Alpha；SWGEmu Finalizer 已于 2026-12-31 关闭，Pre-CU 社区由 New Foundations 接着做。

${sections.join("\n")}

## 下载前，注意这几件事

1. 只从项目官网、官方 GitHub/GitLab 或官方社区给的链接下载。
2. 有 APK/EXE，又不在应用商店里，尽量对一下项目公布的 SHA-256。没有校验值的，至少只从官方域名下。
3. 别拿原游戏的邮箱和密码去注册。停服游戏的老账号库一般早没了。
4. 页面出现“买水晶”“付费 VIP”“代充”这类入口时，先搞清楚项目有没有权运营。相关风险我们会写进条目。
5. 权利人可能改主意，项目也可能关服。收藏这个页面，不代表它一直能用。

## 相关页面

- [线上即玩：打开就能玩的旧游戏](./play-now.md)
- [观察名单：还没核实的项目](./watchlist.md)
- [收录标准](../docs/criteria.md)
- [许可和第三方权利](../docs/licensing.md)

---

最近核对：**${data.updated}**。这里不存任何客户端、ROM、安装包或服务器地址。
`;
}
