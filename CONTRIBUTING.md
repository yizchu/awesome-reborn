# 怎么帮忙

这个清单靠大家一起补。发现失效链接、知道新项目、改一个错字，都算帮忙；第一次提 PR 也完全没问题，不用等准备得很完美。

## 能帮什么

- 推荐新的游戏资源，最好有官网、来源和获取方式；
- 更新旧条目：关了、换域名了、停止下载了、变成归档了；
- 改错：年份、平台、许可、授权说法不对；
- 修链接、修文档、改脚本。

## 别发什么

- 游戏客户端、ROM、安装包、补丁，或者任何二进制文件；
- 破解、序列号、绕过 DRM、绕过付费的办法；
- 没有来源的网盘链接、聚合站下载按钮；
- 不知道谁在维护的“整合包”；
- 没证据的“已授权”。没有就写“未发现授权声明”。

## 怎么改数据

所有条目都在 [data/entries.json](data/entries.json)。

`games/play-now.md`、`games/revived.md` 和 README 里带标记的列表是脚本生成的，别直接改。改完数据跑：

```bash
npm run check
npm run build
```

需要 Node.js 20 或更高版本，不用装依赖。

## 一条记录长什么样

线上游戏：

```json
{
  "id": "example-game",
  "section": "online",
  "kind": "game",
  "name": "中文名",
  "original_name": "Original Name",
  "status": "live",
  "access": "浏览器",
  "client": "none",
  "rights": "freeware",
  "rights_note": "权利方在官网把它作为 freeware 放出来了。",
  "code_license": null,
  "release_year": 1995,
  "summary": "这是什么，为什么值得收。",
  "links": [
    {
      "label": "在线玩",
      "url": "https://example.com/play"
    },
    {
      "label": "来源说明",
      "url": "https://example.com/license"
    }
  ],
  "caution": "用的时候注意什么。",
  "reviewed": "2027-01-01"
}
```

停服项目：

```json
{
  "id": "example-revival",
  "section": "shutdown",
  "category": "community",
  "name": "项目名",
  "game": "原游戏名",
  "original_name": "Original Game",
  "status": "live",
  "access": "项目启动器",
  "client": "launcher",
  "rights": "fan",
  "rights_note": "项目自己说和权利方无关，没看到授权。",
  "code_license": "未公开",
  "release_year": 2003,
  "shutdown_year": 2013,
  "summary": "项目做什么，现在能不能玩。",
  "links": [
    {
      "label": "官网",
      "url": "https://example.com/"
    }
  ],
  "caution": "下载和使用时注意什么。",
  "reviewed": "2027-01-01"
}
```

字段含义：

- `section`：`online`、`github` 或 `shutdown`；
- `kind`：只给线上条目，`platform` / `game`；
- `category`：停服条目用 `licensed` / `open` / `official` / `community`；GitHub 项目用 `browser` / `engine-remake`；
- `status`：`live` / `beta` / `alpha` / `preserved` / `self-host`；
- `rights`：标签的意思见 [docs/criteria.md](docs/criteria.md)；
- `client`：`none` / `launcher` / `own-client` / `project-download`；
- `reviewed`：最后上传（复核）的日期。

GitHub 项目的主链接必须是 `github.com` 上的项目页；README 表格里的“类型”会按 `category` 显示成“浏览器移植”或“引擎重制”。

## 来源怎么写

PR 里至少给一个能点开的依据：

- 权利人或项目自己的授权说明；
- 项目页脚、README、LICENSE；
- 官方公告、开发者博客；
- 官方仓库的许可证文件。

如果只找到社区讨论，就在 `rights_note` 里写“只看到社区线索”，并把 `rights` 填成 `unclear`。

## 提交前过一遍

- [ ] `npm run check` 能过；
- [ ] 官网或代码仓库自己点开过；
- [ ] 没传二进制文件；
- [ ] 没把“代码开源”写成“游戏也能用”；
- [ ] 同一个游戏/项目没有重复；
- [ ] 状态、客户端要求、来源说明能对上；
- [ ] 改了旧条目的话，把依据也放上。

PR 标题写短一点就行，比如 `Add: Homecoming`、`Update: SWGEmu Finalizer status`。描述里写清楚：为什么值得加、从哪进、凭什么说它是这个来源。

## 讨论方式

有疑问就问“证据是什么”，别急着给人扣帽子。能好好说就好好说。

## 谢谢

感谢每一个补条目、核链接、改错、写脚本、提 Issue 的人。这个清单不是一个人做出来的。
