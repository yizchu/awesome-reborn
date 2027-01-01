# awesome-reborn

> 收集已经下线的游戏，以及让它们重新能玩的办法。

这里主要记三件事：**去哪玩、要不要自己准备客户端、这个项目靠不靠谱**。

先说清楚：

- 这里不放游戏文件，没有客户端、ROM、安装包，也没有破解补丁。
- 很多项目是粉丝自己做的，没有官方授权。我们会标出来，不替你保证“绝对合法”。
- 想少踩坑，先看有授权、开放素材、freeware/shareware 的条目；粉丝项目放在后面，风险写清楚。

## 从这里看

| 你想找的 | 去哪看 |
| --- | --- |
| 打开网页就能玩的旧游戏 | [线上即玩](./games/play-now.md) |
| 某个停服游戏的复活项目 | [停服重建](./games/revived.md) |
| 有线索、但还没核实的项目 | [观察名单](./games/watchlist.md) |
| 这个仓库怎么判断“能不能收” | [收录标准](./docs/criteria.md) |

目前只做了游戏。网站和应用以后再加，计划在 [docs/roadmap.md](./docs/roadmap.md)。

## 现在有什么

<!-- STATS:START -->
- 现在一共 **48** 条：能在线玩的 **22** 条（网站 11、单款游戏 9、工具 2），停服后重开的 **26** 条（有授权 1、开放素材 2、官方重启 3、粉丝项目 20）。
- 其中 **23** 条能用浏览器打开（包括网页入口和网页客户端）。
- 最近核对：**2027-01-01**。项目状态会变，以官网为准。
<!-- STATS:END -->

## 先玩这几个

<!-- FEATURED:START -->
| 类型 | 名称 | 一句话 | 入口 |
| --- | --- | --- | --- |
| 线上 · 游戏 | **三维弹球：太空军校生** | Windows 95 自带的弹珠台。有人把引擎逆向出来，做出了能重新编译、也能在浏览器里跑的版本。 | [Kuakua 在线玩](https://kuakua.app/zh-CN/games/space-cadet-pinball) |
| 线上 · 游戏 | **Poptropica** | Flash 时代的冒险游戏。2024 年原站并入 Coolmath Games，岛还在，能接着玩。 | [在 Coolmath Games 游玩](https://www.coolmathgames.com/0-poptropica) |
| 线上 · 游戏 | **Beneath a Steel Sky** | 赛博朋克点击冒险。2003 年 Revolution 把它作为免费软件放出来，ScummVM 能下，也能在浏览器里玩。 | [ScummWEB 在线玩](https://scummweb.tsilva.eu/beneath-a-steel-sky/play) |
| 停服 · 有明确授权 | **Homecoming** | NCSoft 2012 年关了 City of Heroes。Homecoming 2024 年拿到 NCSOFT 的有限授权，现在还在开服。 | [安装与注册指引](https://forums.homecomingservers.com/getting-started/) |
| 停服 · 开放素材重建 | **Groddle Afternoon** | Glitch 的美术和服务器代码公开后，有人用它们重做的网页版。能单机，也能注册后和别人一起玩。 | [浏览器联机版](https://groddleafternoon.com/play/online/) |
| 停服 · 社区重建 | **Toontown Rewritten** | 迪士尼 2013 年关了 Toontown Online。粉丝按公开资料重建了一个免费服，一直开到现在。 | [官网与下载](https://www.toontownrewritten.com/) |
| 停服 · 社区重建 | **Force Arena Reborn** | Star Wars: Force Arena 关服后，粉丝把服务器重新做出来了。有安卓、Windows 和 iOS 版。 | [官网](https://forcearena.net/) |
<!-- FEATURED:END -->

## 标签怎么读

每个条目都会标一个来源。看不懂的话，按这个表来：

| 标签 | 大白话 |
| --- | --- |
| 🟢 **明确授权** | 权利方点头了。也要看它的具体条款。 |
| 🟢 **官方运营** | 原厂或接手运营的公司自己开的。 |
| 🟢 **开放素材** | 美术、内容或代码是权利方公开出来的。 |
| 🟢 **官方免费** | 权利方把完整游戏免费放出来了。 |
| 🟢 **共享软件** | 权利方允许免费分发试玩版或某一章。 |
| 🟡 **仅代码开源** | 服务器代码能看能用，但游戏客户端、美术、商标不一定能动。 |
| 🟡 **粉丝项目** | 粉丝做的，没看到官方授权。能玩，但有风险。 |
| 🟠 **档案 / 第三方** | 收藏网站、图书馆或聚合站。里面每个游戏的情况不一样。 |
| 🔴 **待核实** | 项目在，但来源、收费或授权没说清。先别付钱。 |

更细的说明在 [docs/criteria.md](./docs/criteria.md) 和 [docs/licensing.md](./docs/licensing.md)。

## 想自己搭着玩

有些项目不是给普通玩家的。它们只提供了服务器代码，客户端要你自己找，环境也要自己配。

想研究的话，可以先看这些：

- WildStar → **Bezgelor**
- Marvel Heroes → **MHServerEmu**
- Clone Wars Adventures → **Oxide**
- RuneScape Classic → **OpenRSC**
- FusionFall → **OpenFusion**

这类项目的共同点是：代码开源，游戏文件不一定开源。动手前先看条目里的“需自备原版客户端”和风险提示。

## 怎么更新

所有条目都放在 [data/entries.json](./data/entries.json)。页面是脚本从数据生成的，别直接改 Markdown 表格。

```bash
npm run check   # 检查数据、文档链接和生成结果
npm run build   # 重新生成游戏页面
npm run links   # 查链接（需要能访问外网）
```

发现链接挂了、项目关了，或者你知道新项目，欢迎开 issue 或提 PR。具体见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

别发这些东西：

- 游戏客户端、ROM、安装包、补丁；
- 破解、序列号、绕过付费或 DRM 的办法；
- 只有下载按钮、没有来源和说明的网盘链接；
- 已经停更、或者根本查不到是谁在维护的项目。

## 许可

这个仓库里的文字、清单、数据和脚本，用的是 **CC BY-NC 4.0**（署名—非商业性使用）。

简单说：

- 可以转载、修改，但要署名，也要说明改了什么；
- 不能拿去商用；
- 不授予专利和商标权；
- 不覆盖被链接的游戏、客户端、美术和项目。那些要看各自的许可。

完整文本在 [LICENSE](./LICENSE)。

## 最后一句

这里只是指路，没法替任何项目做担保。项目可能明天就关，也可能被权利人找上门。用之前自己判断，别把原账号的密码拿去注册，也别在没核实过的站里付钱。
