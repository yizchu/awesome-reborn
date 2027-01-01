# 线上即玩：打开就能玩的旧游戏

> 自动生成自 [data/entries.json](../data/entries.json)。请修改数据后运行 `npm run build`，不要直接编辑本文件。

这里的东西不用你自己搭服务器，浏览器里打开就能玩。既有单款游戏，也有能玩到一大堆旧游戏的门户和档案馆。

## 先看这几句

- **游戏站/档案** 是一个站里有很多游戏。站点能上，不代表站里每个游戏都能随便转载。
- **单款游戏** 直接指向一个作品。优先选 freeware、shareware、有官方授权或者素材公开的版本。
- 免责声明和标签说明见 [docs/criteria.md](../docs/criteria.md)。

## 一、游戏站和在线档案

| 平台 | 内容与注意 | 权利 / 来源 | 入口 |
| --- | --- | --- | --- |
| **Internet Archive · MS-DOS Games** | 数千款 MS-DOS 游戏通过 DOSBox 在浏览器里运行，从共享软件到商业作品都有，包括共享版 DOOM、Wolfenstein 3D 和 Commander Keen。<br>⚠️ 首次加载可能较慢；部分条目只是演示版、共享版或需要键盘操作。 | **🟠 档案 / 第三方**<br>Internet Archive 的保存型馆藏；每款游戏权利不同，不能把整个馆藏当作自由软件。 | [浏览合集](https://archive.org/details/softwarelibrary_msdos_games) · [Internet Archive](https://archive.org/) |
| **Internet Archive · The Internet Arcade** | 在浏览器中模拟街机游戏，由 Internet Archive 维护的街机馆藏。<br>⚠️ 并非所有作品都有明确的再分发许可；不要将档案访问等同于获得复制授权。 | **🟠 档案 / 第三方**<br>街机 ROM 的版权与保存合法性因地区和作品而异；这里仅作为档案入口。 | [浏览街机馆藏](https://archive.org/details/internetarcade) |
| **ScummWEB** | 独立的 ScummVM 浏览器前端，内置一个小型冒险游戏库（含 Beneath a Steel Sky、Flight of the Amazon Queen、Lure of the Temptress 等 freeware 和演示版），也支持导入自己的游戏包。<br>⚠️ 第三方浏览器前端，并非 ScummVM 官方；需要支持 WebAssembly 的现代浏览器。 | **🟢 官方免费**<br>游戏库中的完整游戏以 freeware 发布，同时收录演示版；具体以各游戏页的许可证说明为准。ScummWEB 前端为 0BSD，ScummVM 引擎为 GPL。<br><sub>代码：0BSD（前端）；GPL（ScummVM 引擎）</sub> | [打开 ScummWEB](https://scummweb.tsilva.eu/) · [ScummVM 免费游戏列表](https://www.scummvm.org/games/) · [项目源码](https://github.com/tsilva/scummweb) |
| **Newgrounds** | 老牌 Flash 与 HTML5 游戏社区，保留了大量作者自行上传的经典作品。<br>⚠️ 自动访问可能触发人机验证；旧 Flash 内容不一定都能正常跑。 | **🟢 官方运营**<br>站点由 Newgrounds 官方运营；每款游戏的版权仍归其作者，站点上架不等于允许任意转载。 | [游戏区](https://www.newgrounds.com/games) |
| **Armor Games** | 老牌网页游戏门户，仍保留许多 Flash 游戏（页面会标注 Flash）。<br>⚠️ 部分游戏需要登录或显示广告；旧 Flash 游戏偶尔会有兼容性问题。 | **🟢 官方运营**<br>门户由 Armor Games 官方运营；游戏由开发者或发行方授权上架。 | [Armor Games](https://armorgames.com/) |
| **Nitrome** | 英国像素风网页游戏工作室，官方把 30 多款经典 Flash 游戏转换成了 HTML5，可直接在线玩。<br>⚠️ 部分旧页面仍可能依赖 Flash 或移动端入口。 | **🟢 官方运营**<br>Nitrome 官方门户；旧 Flash 游戏由其自行转换为 HTML5，版权归 Nitrome。 | [全部游戏](https://www.nitrome.com/all-games/) |
| **Coolmath Games** | 老牌益智游戏站，保存了 Poptropica 等旧游戏。<br>⚠️ 页面可能显示广告；部分地区的自动访问会被 Cloudflare 拦截。 | **🟢 官方运营**<br>站点官方运营；2024 年起接手 Poptropica 的保存与托管，其他游戏权利归各自权利人。 | [Coolmath Games](https://www.coolmathgames.com/) · [Poptropica 专区](https://www.coolmathgames.com/0-poptropica) |
| **Miniclip** | 老牌网页小游戏门户，仍可玩到多款经典休闲游戏。<br>⚠️ 旧游戏入口可能改版、下架或迁移到移动端。 | **🟢 官方运营**<br>Miniclip 官方门户；经典游戏的上架与下架由平台决定。 | [Miniclip](https://www.miniclip.com/) |
| **Kuakua 游戏区** | 中文心理与益智工具站，游戏区提供 3D Pinball 等点开即玩的怀旧内容。<br>⚠️ 第三方托管，游戏数据权利未确认；只作为入口线索，不代表取得复制或再分发许可。 | **🟠 档案 / 第三方**<br>第三方中文站点，托管或嵌入了 3D Pinball 等怀旧游戏；未提供权利授权说明。 | [游戏区](https://kuakua.app/zh-CN/games) · [3D Pinball 页面](https://kuakua.app/zh-CN/games/space-cadet-pinball) |
| **MiniGamesVille** | 聚合大量免费小游戏的英文站点，覆盖许多轻度怀旧玩法。<br>⚠️ 广告和追踪较多；不保证每款游戏都获得权利人授权。 | **🟠 档案 / 第三方**<br>聚合站，游戏多由第三方提供或通过网页嵌入；需逐款判断授权。 | [MiniGamesVille](https://minigamesville.com/) |
| **ClassicReload** | 提供 6000 多款 DOS、Windows 与主机游戏的浏览器模拟，包括《俄勒冈之旅》《文明》《波斯王子》等。<br>⚠️ 权利状态与安全性需谨慎评估；优先选择有明确 freeware/shareware 依据的条目。 | **🟠 档案 / 第三方**<br>第三方保存站，自称收录 abandonware；abandonware 不等于权利人授权，仍需按辖区判断。 | [ClassicReload](https://classicreload.com/) |
| **在线 DOS 游戏（dos.lol）** | 1800 多款中文 DOS 游戏，点开就能在浏览器里跑；《金庸群侠传》《大富翁3》《三国志II》等都在。<br>⚠️ 有 VIP/桌面版入口；第三方游戏版权要按地区判断。 | **🟠 档案 / 第三方**<br>个人维护的中文 DOS 游戏合集；游戏版权归各自权利人，站点没有提供逐款授权说明。 | [在线 DOS 游戏](https://dos.lol/) · [数据源 GitHub](https://github.com/rwv/chinese-dos-games) |

## 二、单款游戏

| 游戏 | 年代 | 简介与注意 | 权利 / 来源 | 入口 |
| --- | --- | --- | --- | --- |
| **Prince of Persia (PrinceJS)**<br><sub>Prince of Persia</sub> | 1990 | 用 HTML5/JavaScript 重写的初代《波斯王子》（MS-DOS 版），支持键盘、触屏与手柄。<br>⚠️ 代码开源不等于游戏素材可用；适合学习与自用，公开分发前需确认素材授权。 | **🟡 仅代码开源**<br>PrinceJS 代码为 Unlicense；游戏图像与关卡数据来自 MS-DOS 版，版权仍归 Ubisoft 等权利人。Jordan Mechner 公开代码时明确表示不构成 Prince of Persia 权利授予。<br><sub>代码：Unlicense（仅代码）</sub> | [在线游玩](https://princejs.com/) · [源码与说明](https://github.com/oklemenz/PrinceJS) |
| **红色警戒2：Chrono Divide**<br><sub>Command & Conquer: Red Alert 2</sub> | 2000 | 把《红色警戒2》重做成网页版，支持多人对战；需要自备原版游戏文件。<br>⚠️ 非 EA 官方；国内联机延迟可能高；需要自己准备游戏文件。 | **🟡 社区项目**<br>Chrono Divide 是非营利粉丝项目，和 EA 无关、未获授权；需要自备原版 Red Alert 2 游戏文件。<br><sub>代码：未公开</sub> | [直接玩](https://game.chronodivide.com/) · [项目主页](https://chronodivide.com/) |
| **摩尔庄园（页游）**<br><sub>摩尔庄园</sub> | 2008 | 淘米的经典网页社区，社区和部分经典多人小游戏还在；适合老玩家回去看看。<br>⚠️ 有些旧玩法需要账号或已经下线；别用第三方“夜间版”“破解版”。 | **🟢 官方运营**<br>淘米官方页游；部分旧玩法和小游戏仍在运营，官网是当前入口。 | [官网](http://mole.61.com/) |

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

最近核对：**2027-01-01**。这里只是指路，不替任何第三方项目做担保。
