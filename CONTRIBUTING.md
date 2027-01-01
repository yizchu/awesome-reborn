# 贡献指南

感谢你愿意一起补全 `awesome-reborn`。

## 可以贡献什么

- 新的游戏资源，尤其是有明确来源和获取路径的项目；
- 现有条目的状态更新（关闭、迁移、转为归档、停止下载）；
- 许可证/授权信息的更正；
- 失效链接、错误年份、错误平台信息；
- 文档、翻译、数据校验与自动化改进。

## 不可以提交什么

- 游戏客户端、ROM、安装包、补丁或其他二进制文件；
- 破解、序列号、绕过 DRM、绕过付费的方法；
- 没有来源的网盘链接、聚合站下载按钮；
- 无法核实维护者的“整合包”；
- 对项目授权的猜测。**没有证据就写“未发现授权声明”。**

## 修改数据

所有条目都在 [data/entries.json](data/entries.json)。请不要直接编辑 `games/play-now.md`、`games/revived.md` 和 README 中带标记的区块；它们由脚本生成。

```bash
npm run check       # 校验 + 检查生成文件是否同步
npm run build       # 生成 Markdown
npm run links       # 检查链接（会生成 reports/）
```

需要 Node.js 20 或更高版本；不需要安装依赖。

### 线上即玩条目示例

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
  "rights_note": "权利方在官网将其作为 freeware 发布。",
  "code_license": null,
  "release_year": 1995,
  "summary": "一句话说明是什么，以及为什么值得收录。",
  "links": [
    {
      "label": "在线游玩",
      "url": "https://example.com/play"
    },
    {
      "label": "权利说明",
      "url": "https://example.com/license"
    }
  ],
  "caution": "使用时需要注意的事项。",
  "reviewed": "2027-01-01"
}
```

### 停服重建条目示例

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
  "rights_note": "项目自述与权利人无关，未发现授权声明。",
  "code_license": "未公开",
  "release_year": 2003,
  "shutdown_year": 2013,
  "summary": "项目做什么、现在是否可用。",
  "links": [
    {
      "label": "官网",
      "url": "https://example.com/"
    }
  ],
  "caution": "下载与使用限制。",
  "reviewed": "2027-01-01"
}
```

### 字段说明

- `section`：`online` 或 `shutdown`；
- `kind`：仅线上条目，`platform` / `game` / `tool`；
- `category`：仅停服条目，`licensed` / `open` / `official` / `community`；
- `status`：`live` / `beta` / `alpha` / `preserved` / `self-host`；
- `rights`：按 [docs/criteria.md](docs/criteria.md) 的权利分层选择；
- `client`：`none` / `launcher` / `own-client` / `project-download`；
- `featured`：可选，`true` 时会进入 README 的精选区；
- `reviewed`：本次人工复核日期。

## 新增或修改的权利判断

在 PR 中附上至少一个可点开的依据：

- 权利人或项目的授权声明；
- 项目页脚/README/LICENSE；
- 官方公告或开发者博客；
- 官方仓库的许可证文件。

如果只能找到社区讨论，请在 `rights_note` 中明确写“仅见社区线索”，并把 `rights` 设为 `unclear`。

## 验证

提交前请确认：

- [ ] `npm run check` 通过；
- [ ] 链接至少手动打开过官网页或代码仓库；
- [ ] 没有上传二进制文件；
- [ ] 没有把“代码开源”写成“游戏授权”；
- [ ] 没有同一游戏/项目重复条目；
- [ ] 状态、客户端要求和权利描述彼此一致；
- [ ] 若更新已有条目，附上变更来源。

## 提交 PR

- 标题使用简短说明，例如 `Add: Homecoming`、`Update: SWGEmu Finalizer status`；
- 描述中写“为什么值得收录”“入口是什么”“权利依据是什么”；
- 修改 `data/entries.json` 后运行 `npm run build`，把生成文件一起提交；
- 不要附带 `.exe`、`.apk`、`.zip`、`.iso` 或被 `.gitignore` 忽略的信息。

## 行为准则

请保持友善、基于证据讨论。对权利状态有疑问时，先问“证据是什么”，不要先给对方贴标签。
