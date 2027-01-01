# awesome-reborn

> 把已经下线的游戏、网站和应用重新带回“可以体验”的状态。

**awesome-reborn** 是一份面向普通玩家、也面向想动手学习的人的怀旧资源清单。它不教你如何成为专业逆向工程师，而是把已经有人做出来的“复活”项目整理成**可验证的入口、可理解的获取路径和可判断的权利信息**。

[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg)](./LICENSE)
[![Data validated](https://img.shields.io/badge/data-validated-brightgreen.svg)](./data/entries.json)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

---

## 为什么做这个项目

AI 让逆向工程、代码解释和社区协作的门槛明显下降。一些已经关停的游戏，开始被原作玩家、前开发者或新的运营方重新做出来；一些旧网页游戏则被模拟器和档案库保存下来。

这个项目想解决的不是“怎么写模拟器”，而是更靠前的一步：

- 普通玩家不知道**现在还去哪里玩**；
- 想研究的人不知道**哪些项目还活着、哪些需要自备客户端**；
- 已经停服的项目往往埋在 Discord、论坛和旧新闻里，**没有一份体面的目录**；
- 更麻烦的是，很多“复活”项目没有授权，代码开源也不等于游戏素材可用。

所以我们把入口做出来，同时把权利状态写清楚。**本仓库不托管任何游戏文件**：它只记录公开项目、入口和权利信息，不提供破解、绕过 DRM 或绕过付费的方法。被收录的社区项目可能有法律风险，详见下面的分层标记。

## 目前进度

- ✅ **游戏**：第一批已上线，分为“线上即玩”和“停服重建”两部分。
- ⏳ **网站**：待收集与验证。
- ⏳ **应用**：待收集与验证。
- 路线见 [docs/roadmap.md](./docs/roadmap.md)，最近变更见 [docs/changelog.md](./docs/changelog.md)。

## 游戏部分

| 部分 | 是什么 | 适合谁 | 入口 |
| --- | --- | --- | --- |
| **线上即玩** | 浏览器或小工具打开就能玩：门户、在线档案、单款旧游戏、Flash 模拟器 | 想马上怀旧、不想装客户端的人 | [games/play-now.md](./games/play-now.md) |
| **停服重建** | 官方或社区让停服游戏重新运营：授权项目、官方重启、粉丝服务器、服务端模拟器 | 想找回某个具体停服游戏的人；也能看到自建/研究项目 | [games/revived.md](./games/revived.md) |
| **观察名单** | 有线索但尚未核实的候选项目，不作为推荐入口 | 想一起补全目录的人 | [games/watchlist.md](./games/watchlist.md) |

### 先玩这几个

<!-- FEATURED:START -->
| 类型 | 名称 | 看点 | 入口 |
| --- | --- | --- | --- |
| 线上 · 游戏 | **三维弹球：太空军校生** | Windows 95 时代的经典弹珠台。社区完成了逆向工程与可重新编译的引擎，也有浏览器版本。 | [Kuakua 在线玩](https://kuakua.app/zh-CN/games/space-cadet-pinball) |
| 线上 · 游戏 | **Poptropica** | Flash 时代的经典冒险游戏。原站并入 Coolmath Games 后保留了多个岛屿，可以继续通关。 | [在 Coolmath Games 游玩](https://www.coolmathgames.com/0-poptropica) |
| 线上 · 游戏 | **Beneath a Steel Sky** | 赛博朋克点击冒险经典。建议用 ScummVM 下载并保存正式 freeware 版本，或直接在 ScummWEB 的浏览器前端游玩。 | [ScummWEB 在线玩](https://scummweb.tsilva.eu/beneath-a-steel-sky/play) |
| 停服 · 有明确授权 | **Homecoming** | NCSoft 于 2012 年关闭 City of Heroes 后，Homecoming 于 2024 年获得 NCSOFT 的有限授权继续运营，是少数拥有明确授权的停服 MMO 重建案例。 | [安装与注册指引](https://forums.homecomingservers.com/getting-started/) |
| 停服 · 开放素材重建 | **Groddle Afternoon** | 基于 Glitch 公开素材的浏览器重制，可单人免账号游玩，也可注册后与其他人共享街道。 | [浏览器联机版](https://groddleafternoon.com/play/online/) |
| 停服 · 社区重建 | **Toontown Rewritten** | 迪士尼 2013 年关闭 Toontown Online 后，粉丝基于公开资料重建的免费服务器，已持续运营多年。 | [官网与下载](https://www.toontownrewritten.com/) |
| 停服 · 社区重建 | **Force Arena Reborn** | 粉丝重建的 Star Wars: Force Arena，恢复 1v1/2v2 对战；提供 Android、Windows 与 iOS 安装包。 | [官网](https://forcearena.net/) |
<!-- FEATURED:END -->

### 当前收录

<!-- STATS:START -->
- 共 **48** 条：线上即玩 **22** 条（平台 11、单款 9、工具 2），停服重建 **26** 条（明确授权 1、开放素材 2、官方重启 3、社区重建 20）。
- 其中 **23** 条可以直接在浏览器中运行或游玩（含网页入口与网页客户端）。
- 最近复核：**2027-01-01**。状态会变化，请以项目官网为准。
<!-- STATS:END -->

## 如何理解“合法”和“风险”

本项目以**合法怀旧与游戏保存**为目标，但**并不是所有被收录的社区项目都拥有权利人授权**。为了不把一个灰色项目伪装成“安全项目”，每条记录都要标注权利基础：

| 标记 | 含义 | 使用建议 |
| --- | --- | --- |
| 🟢 **明确授权** | 权利方直接许可，或有明确的项目授权声明 | 仍要遵守该项目的用户协议与地区限制 |
| 🟢 **官方运营 / 官方重启** | 原厂商或接手运营方自己运营 | 认准官方渠道和商店 |
| 🟢 **开放素材** | 美术/内容/代码以 CC0、freeware 等公开 | 分清代码许可与素材许可 |
| 🟢 **官方免费 / 共享软件** | 权利方以 freeware 或 shareware 发布 | 只使用对应的免费版本 |
| 🟡 **仅代码开源** | 服务器/模拟器代码开源，客户端与素材仍归原权利人 | 自建、研究时确认素材来源 |
| 🟡 **社区项目** | 粉丝重建，未发现授权声明 | 按所在地区法律自行判断，仅从项目官方渠道下载 |
| 🟠 **档案 / 第三方** | 图书馆、保存站或聚合站；逐款权利不同 | 不要把整个网站当成授权来源 |
| 🔴 **待核实** | 权利状态或商业化边界不清楚 | 先不要付费，谨慎下载 |

完整标准见 [docs/criteria.md](./docs/criteria.md)，权利说明见 [docs/licensing.md](./docs/licensing.md)，免责声明见 [DISCLAIMER.md](./DISCLAIMER.md)。

## 快速开始

1. **只想玩一下**：打开 [games/play-now.md](./games/play-now.md)，从“单款游戏”开始。
2. **想找某个停服游戏**：打开 [games/revived.md](./games/revived.md)，看这个游戏是官方重启、开放素材，还是社区项目。
3. **想自己搭/研究**：优先看标记为“仅代码开源”的项目，例如 WildStar 的 Bezgelor、Marvel Heroes 的 MHServerEmu、Clone Wars Adventures 的 Oxide、RuneScape Classic 的 OpenRSC、FusionFall 的 OpenFusion。
4. **发现链接失效或项目变了**：欢迎开 issue 或直接提 PR；每条记录都记录复核日期。

## 数据与结构

所有条目都在 [data/entries.json](./data/entries.json)。页面由脚本生成，避免手写表格与数据源漂移：

```text
awesome-reborn/
├─ data/entries.json        # 唯一数据源
├─ games/
│  ├─ play-now.md           # 自动生成：线上即玩
│  ├─ revived.md            # 自动生成：停服重建
│  └─ watchlist.md          # 手工维护：待核实线索
├─ docs/                    # 标准、许可、路线图、变更日志
├─ scripts/                 # 校验、生成、链接检查（Node 20+，零依赖）
├─ .github/                 # CI 与 issue/PR 模板
├─ LICENSE
├─ CONTRIBUTING.md
└─ DISCLAIMER.md
```

```bash
npm run check       # 校验数据 + 检查自动生成文件是否同步
npm run build       # 重新生成 Markdown 页面
npm run links       # 每周一次的链接巡检（生成 reports/）
```

## 贡献

欢迎提供**有来源、有获取路径、有权利说明**的资源。请先读 [CONTRIBUTING.md](./CONTRIBUTING.md)。

**不要**提交：

- 游戏客户端、ROM、安装包、补丁或任何二进制文件；
- 破解、序列号、绕过付费/DRM 的方法；
- 只有下载按钮、没有项目来源或权利说明的网盘链接；
- 无法核实、或已经明显停止维护的项目。

## 许可与第三方权利

本仓库中**原创的文档、清单、数据与脚本**按 **Creative Commons Attribution-NonCommercial 4.0 International（CC BY-NC 4.0）** 提供：

- 可以复制、转载、改编，但需署名并注明是否修改；
- **不得用于商业目的**；
- 不提供任何担保；
- 该许可**不授予专利或商标权**。

它覆盖的是本仓库的整理成果，**不覆盖**被链接的游戏、项目、客户端、美术、标题或商标。每个第三方项目有自己的许可和用户协议；使用时请分别遵守。

完整许可文本见 [LICENSE](./LICENSE)。本项目不是 OSI 定义的“开源”项目，因为许可包含非商业限制；如果你要提交到 GitHub，GitHub 可能把它显示为 “Other” 或 “CC BY-NC 4.0”，这是正常的。

## 免责声明

本项目与任何游戏公司、平台或社区项目均无隶属关系，也未得到其背书。收录不表示授权、合作或安全审计。第三方项目可能随时关闭、改版、改变许可，或受到权利人的删除要求。

**请自行判断当地法律与项目条款；本仓库不提供法律意见，也不承诺任何下载安全。**
