# Contributing

谢谢帮忙。这个清单的表格是**生成的**：README 里 `<!-- LIST:START -->` 到 `<!-- LIST:END -->` 之间，以及 `games/play-now.md`、`games/revived.md`。别手改这些地方；要改内容就改 [data/entries.json](data/entries.json)，然后跑一下脚本。

## 加一个项目

开 PR，在 `data/entries.json` 的 `entries` 数组里加一条。不熟 JSON 的话，直接开 Issue 写项目名和链接也行，维护者可以补。

```json
{
  "id": "owner-repo",
  "section": "github",
  "category": "browser",
  "name": "项目名",
  "game": "原游戏名",
  "original_name": "Original Game",
  "status": "live",
  "access": "浏览器",
  "client": "own-client",
  "rights": "open-code",
  "rights_note": "代码和素材的权利状态，一句写清楚。",
  "code_license": "MIT",
  "release_year": 1998,
  "summary": "一句话说明这个项目是什么。",
  "links": [
    { "label": "GitHub", "url": "https://github.com/owner/repo" }
  ],
  "caution": "使用前要注意什么。",
  "reviewed": "2027-01-01"
}
```

- `id` 不要和现有条目重复。
- `section` 用 `online`、`github` 或 `shutdown`。
- `online` 用 `kind`（`platform` / `game`）。
- `github` 用 `category`（`browser` / `engine-remake`），主链接必须是 `github.com` 上的项目页。
- `shutdown` 用 `category`（`licensed` / `open` / `official` / `community`），还要 `shutdown_year`。
- `status`、`rights`、`client` 的值见现有条目和 [docs/criteria.md](docs/criteria.md)。
- `reviewed` 写成最后上传或复核的日期。

## 收什么

- 线上能玩的：游戏站、老游戏档案站，或者单款旧游戏的浏览器移植、源码移植、引擎重制。
- 停服后真的重新跑起来的：官方重启、授权重启、社区服务器或单机复刻。**原来一直在运营的游戏不算复活。**
- 至少有一个公开能打开的官网、项目页或代码仓库。
- 没有官方授权也可以收，但 `rights` 要如实写；没找到就写 `unclear` 或“未发现授权声明”。

## 不收什么

- 纯 MOD、ROM 修改版、跟原游戏无关的同人新作。
- 单独的工具项目。
- 客户端、ROM、ISO、BIOS、安装包、补丁、破解、序列号；指向这些文件的直链，或者网盘整合包。
- 没证据就写“已授权”。
- 重复条目。
- 把还在运营的游戏写成“停服复活”。

## 改已有条目

在 `data/entries.json` 找到对应 `id` 改字段，把 `reviewed` 改成这次日期。链接失效、项目改名、停止下载、改成归档站，都可以直接更新；拿不准就开 Issue。

## 本地跑一遍

需要 Node.js 20+，不用装依赖。

```bash
npm run build   # 生成 README 列表和 games/ 页面
npm run check   # 校验数据、本地链接和生成文件是否同步
npm run links   # 检查外部链接，写 reports/link-check.md
```

## 权利人

如果你希望删除某个条目，开 Issue 说明是哪一个，我们会处理。

---

PR 标题写短一点，比如 `Add: Homepage`、`Update: Example status`。不用写得很正式，剩下的我们来整理。谢谢帮忙。
