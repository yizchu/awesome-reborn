# 线上即玩：怀旧游戏、门户与档案

> 自动生成自 [data/entries.json](../data/entries.json)。请修改数据后运行 `npm run build`，不要直接编辑本文件。

线上即玩的定义是：**打开网页或安装一个小工具即可开始**，不需要自己寻找、搭建或修补一套停服游戏的服务器。这里既有单款游戏，也有能继续玩到大量旧游戏的门户、档案和模拟器。

## 先读这一页

- **平台/档案** 是入口型资源，一个站点里有很多游戏；平台合法不等于平台上的每一款游戏都获得再分发授权。
- **单款游戏** 是能明确指向某个作品的入口；优先选择有 freeware、shareware、官方授权或公开素材依据的版本。
- **工具** 只负责运行旧内容，不提供游戏；Ruffle 和 Flashpoint 都不会自动让内容变成可自由复制的作品。
- 标记体系、权利分层和收录标准见 [docs/criteria.md](../docs/criteria.md) 与 [docs/licensing.md](../docs/licensing.md)。

## 一、先选入口：游戏门户与在线档案

| 平台 | 内容与注意 | 权利 / 来源 | 入口 |
| --- | --- | --- | --- |
| **Internet Archive · MS-DOS Games** | 数千款 MS-DOS 游戏通过 DOSBox 在浏览器里运行，从共享软件到商业作品都有。<br>⚠️ 首次加载可能较慢；部分条目只是演示版、共享版或需要键盘操作。 | **🟠 档案 / 第三方**<br>Internet Archive 的保存型馆藏；每款游戏权利不同，不能把整个馆藏当作自由软件。 | [浏览合集](https://archive.org/details/softwarelibrary_msdos_games) · [Internet Archive](https://archive.org/) |
| **Internet Archive · The Internet Arcade** | 在浏览器中模拟街机游戏，由 Internet Archive 维护的街机馆藏。<br>⚠️ 并非所有作品都有明确的再分发许可；不要将档案访问等同于获得复制授权。 | **🟠 档案 / 第三方**<br>街机 ROM 的版权与保存合法性因地区和作品而异；这里仅作为档案入口。 | [浏览街机馆藏](https://archive.org/details/internetarcade) |
| **ScummWEB** | 独立的 ScummVM 浏览器前端，内置一个可浏览器运行的小型冒险游戏库（含 freeware 与演示版），也支持导入自己的游戏包。<br>⚠️ 第三方浏览器前端，并非 ScummVM 官方；需要支持 WebAssembly 的现代浏览器。 | **🟢 官方免费**<br>游戏库中的完整游戏以 freeware 发布，同时收录演示版；具体以各游戏页的许可证说明为准。ScummWEB 前端为 0BSD，ScummVM 引擎为 GPL。<br><sub>代码：0BSD（前端）；GPL（ScummVM 引擎）</sub> | [打开 ScummWEB](https://scummweb.tsilva.eu/) · [ScummVM 免费游戏列表](https://www.scummvm.org/games/) · [项目源码](https://github.com/tsilva/scummweb) |
| **Newgrounds** | 老牌 Flash 与 HTML5 游戏社区，保留了大量作者自行上传的经典作品，旧内容可由 Ruffle 运行。<br>⚠️ 自动访问可能触发人机验证；Ruffle 对旧 Flash 游戏的兼容性并不完美。 | **🟢 官方运营**<br>站点由 Newgrounds 官方运营；每款游戏的版权仍归其作者，站点上架不等于允许任意转载。 | [游戏区](https://www.newgrounds.com/games) · [Ruffle 模拟器](https://ruffle.rs/) |
| **Armor Games** | 老牌网页游戏门户，仍保留许多 Flash 游戏（页面会标注 Flash），可用 Ruffle 游玩。<br>⚠️ 部分游戏需要登录或显示广告；Flash 游戏在 Ruffle 下可能有兼容性问题。 | **🟢 官方运营**<br>门户由 Armor Games 官方运营；游戏由开发者或发行方授权上架。 | [Armor Games](https://armorgames.com/) |
| **Nitrome** | 英国像素风网页游戏工作室，官方把 30 多款经典 Flash 游戏转换成了 HTML5，可直接在线玩。<br>⚠️ 部分旧页面仍可能依赖 Flash 或移动端入口。 | **🟢 官方运营**<br>Nitrome 官方门户；旧 Flash 游戏由其自行转换为 HTML5，版权归 Nitrome。 | [全部游戏](https://www.nitrome.com/all-games/) |
| **Coolmath Games** | 老牌益智游戏站，旧 Flash 游戏可通过 Ruffle 运行，并保存了 Poptropica。<br>⚠️ 页面可能显示广告；部分地区的自动访问会被 Cloudflare 拦截。 | **🟢 官方运营**<br>站点官方运营；2024 年起接手 Poptropica 的保存与托管，其他游戏权利归各自权利人。 | [Coolmath Games](https://www.coolmathgames.com/) · [Poptropica 专区](https://www.coolmathgames.com/0-poptropica) |
| **Miniclip** | 老牌网页小游戏门户，仍可玩到多款经典休闲游戏。<br>⚠️ 旧游戏入口可能改版、下架或迁移到移动端。 | **🟢 官方运营**<br>Miniclip 官方门户；经典游戏的上架与下架由平台决定。 | [Miniclip](https://www.miniclip.com/) |
| **Kuakua 游戏区** | 中文心理与益智工具站，游戏区提供 3D Pinball 等点开即玩的怀旧内容。<br>⚠️ 第三方托管，游戏数据权利未确认；只作为入口线索，不代表取得复制或再分发许可。 | **🟠 档案 / 第三方**<br>第三方中文站点，托管或嵌入了 3D Pinball 等怀旧游戏；未提供权利授权说明。 | [3D Pinball 页面](https://kuakua.app/zh-CN/games/space-cadet-pinball) · [游戏区](https://kuakua.app/zh-CN/games) |
| **MiniGamesVille** | 聚合大量免费小游戏的英文站点，覆盖许多轻度怀旧玩法。<br>⚠️ 广告和追踪较多；不保证每款游戏都获得权利人授权。 | **🟠 档案 / 第三方**<br>聚合站，游戏多由第三方提供或通过网页嵌入；需逐款判断授权。 | [MiniGamesVille](https://minigamesville.com/) |
| **ClassicReload** | 提供 6000 多款 DOS、Windows 与主机游戏的浏览器模拟，包括《俄勒冈之旅》《文明》《波斯王子》等。<br>⚠️ 权利状态与安全性需谨慎评估；优先选择有明确 freeware/shareware 依据的条目。 | **🟠 档案 / 第三方**<br>第三方保存站，自称收录 abandonware；abandonware 不等于权利人授权，仍需按辖区判断。 | [ClassicReload](https://classicreload.com/) |

## 二、单款游戏

| 游戏 | 年代 | 简介与注意 | 权利 / 来源 | 入口 |
| --- | --- | --- | --- | --- |
| **三维弹球：太空军校生**<br><sub>3D Pinball for Windows – Space Cadet</sub> | 1995 | Windows 95 时代的经典弹珠台。社区完成了逆向工程与可重新编译的引擎，也有浏览器版本。<br>⚠️ 若要合法使用，请自备原版数据并遵守 Microsoft 等权利人的许可；不要把第三方托管页当作授权来源。 | **🟠 档案 / 第三方**<br>引擎代码 MIT；原始图像与声音仍属 Microsoft 等权利人，开源仓库不包含游戏数据。Kuakua 的在线版未提供授权说明。<br><sub>代码：MIT（引擎）</sub> | [Kuakua 在线玩](https://kuakua.app/zh-CN/games/space-cadet-pinball) · [开源引擎 k4zmu2a](https://github.com/k4zmu2a/SpaceCadetPinball) · [Web 移植（自备数据）](https://github.com/au12/spacecadet-web) · [Alula Web 版](https://alula.github.io/SpaceCadetPinball) |
| **Poptropica** | 2007 | Flash 时代的经典冒险游戏。原站并入 Coolmath Games 后保留了多个岛屿，可以继续通关。<br>⚠️ 旧会员功能可能不可用；自动访问 Coolmath 可能被 Cloudflare 拦截。 | **🟢 官方运营**<br>Coolmath Games 于 2024 年 1 月宣布接手 Poptropica 的保存与托管；游戏已不再主动更新。 | [在 Coolmath Games 游玩](https://www.coolmathgames.com/0-poptropica) · [2024 迁移公告](https://www.coolmathgames.com/blog/poptropica-migration) |
| **Beneath a Steel Sky** | 1994 | 赛博朋克点击冒险经典。建议用 ScummVM 下载并保存正式 freeware 版本，或直接在 ScummWEB 的浏览器前端游玩。<br>⚠️ ScummWEB 是第三方前端；请保留官方 freeware 文件作为备份。 | **🟢 官方免费**<br>Revolution 于 2003 年将游戏数据以 freeware 发布；ScummVM 提供官方免费下载。 | [ScummWEB 在线玩](https://scummweb.tsilva.eu/beneath-a-steel-sky/play) · [ScummVM 免费下载](https://www.scummvm.org/games/) |
| **Flight of the Amazon Queen** | 1995 | B 级片风格的丛林冒险喜剧。可以在浏览器中通过 ScummWEB 游玩，或下载 freeware 版本配合 ScummVM。<br>⚠️ ScummWEB 为第三方前端；完整对话版文件较大，首次加载需要等待。 | **🟢 官方免费**<br>游戏数据由权利方作为 freeware 发布；ScummVM 提供官方免费下载。 | [ScummWEB 在线玩](https://scummweb.tsilva.eu/flight-of-the-amazon-queen/play) · [ScummVM 免费下载](https://www.scummvm.org/games/) |
| **Lure of the Temptress** | 1992 | Revolution 的第一款点击冒险游戏，也是 Virtual Theatre 角色系统的起点。<br>⚠️ 即时推进的 NPC 行为与较早期操作可能需要适应。 | **🟢 官方免费**<br>Revolution 于 2003 年将游戏以 freeware 发布；ScummVM 提供官方免费下载。 | [ScummWEB 在线玩](https://scummweb.tsilva.eu/lure-of-the-temptress/play) · [ScummVM 免费下载](https://www.scummvm.org/games/) |
| **DOOM（共享版第一章）**<br><sub>DOOM</sub> | 1993 | 第一人称射击的里程碑。Internet Archive 提供第一章共享版的浏览器 DOSBox 版本。<br>⚠️ 不要将共享版自由分发理解为整个 DOOM 系列免费；Archive 页面加载可能较慢。 | **🟢 共享软件**<br>id Software 以 shareware 形式免费分发第一章；完整版仍需购买或持有正版。 | [在 Internet Archive 游玩](https://archive.org/details/DoomsharewareEpisode) |
| **Wolfenstein 3D（共享版）**<br><sub>Wolfenstein 3D</sub> | 1992 | id Software 的经典第一人称射击，浏览器内提供共享版章节。<br>⚠️ Archive 上的条目不一定随附清晰的权利说明；请自行确认具体版本。 | **🟢 共享软件**<br>第一章作为 shareware 分发；后续章节与完整版属于商业内容。 | [在 Internet Archive 游玩](https://archive.org/details/msdos_Wolfenstein_3D_1992) |
| **Commander Keen 1：Marooned on Mars（共享版）**<br><sub>Commander Keen: Invasion of the Vorticons, Episode One: Marooned on Mars</sub> | 1990 | id Software 早期的横版平台游戏，在浏览器中由 DOSBox 运行。<br>⚠️ 共享版仅含第一章；后续章节需要另行购买或使用正版。 | **🟢 共享软件**<br>初代《Commander Keen》第一章为 shareware，可自由分发。 | [在 Internet Archive 游玩](https://archive.org/details/commander_keen_volume_one_131) |
| **Prince of Persia (PrinceJS)**<br><sub>Prince of Persia</sub> | 1990 | 用 HTML5/JavaScript 重写的初代《波斯王子》（MS-DOS 版），支持键盘、触屏与手柄。<br>⚠️ 代码开源不等于游戏素材可用；适合学习与自用，公开分发前需确认素材授权。 | **🟡 仅代码开源**<br>PrinceJS 代码为 Unlicense；游戏图像与关卡数据来自 MS-DOS 版，版权仍归 Ubisoft 等权利人。Jordan Mechner 公开代码时明确表示不构成 Prince of Persia 权利授予。<br><sub>代码：Unlicense（仅代码）</sub> | [在线游玩](https://princejs.com/) · [源码与说明](https://github.com/oklemenz/PrinceJS) |

## 三、需要安装的工具

| 工具 | 作用与注意 | 授权 | 入口 |
| --- | --- | --- | --- |
| **Ruffle** | 用 Rust 和 WebAssembly 实现的 Flash 模拟器，可直接替换网页中的 Flash 播放器。<br>⚠️ 仍处于持续开发中，部分 ActionScript 3 内容与旧站点无法运行。 | **🟡 仅代码开源**<br>Ruffle 以 MIT / Apache-2.0 开源；它不提供游戏内容，只负责运行 Flash。<br><sub>代码：MIT / Apache-2.0</sub> | [官网](https://ruffle.rs/) · [下载扩展与桌面版](https://ruffle.rs/downloads) |
| **Flashpoint Archive** | 保存网页游戏、动画与交互体验的桌面档案，支持 Flash、Shockwave、HTML5 等多种技术。<br>⚠️ 需要安装桌面客户端；先查看项目的使用条款，再决定是否保存/分享具体游戏。 | **🟠 档案 / 第三方**<br>启动器、代理与安全组件开源；保存的 20 万+ 游戏/动画各自权利不同，程序开源不等于内容授权。<br><sub>代码：各组件的开源许可证不同，以项目仓库为准</sub> | [官网](https://flashpointarchive.org/) · [下载 Flashpoint](https://flashpointarchive.org/downloads) · [搜索条目](https://flashpointarchive.org/search) |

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

最后复核：**2027-01-01**。本页是入口索引，不是对任何第三方内容的授权或安全审计。
