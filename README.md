# yuki-friends

helloyuki 个人主页的友情链接数据。每个站点在 `data/friends/` 下对应一个 JSON 文件。

## 申请友链

1. Fork 本仓库，在 `data/friends/` 下新建一个英文文件名的 JSON 文件。
2. 按下面的格式填写站点信息，提交 Pull Request。
3. 自动检查会校验格式；审核通过并合并后，主页友链页会读取更新后的数据。

```json
{
  "name": "你的站点名",
  "avatar": "https://example.com/avatar.png",
  "description": "一句话介绍",
  "url": "https://example.com/"
}
```

四项均为必填字符串，头像和站点地址须为 HTTP 或 HTTPS URL。请确保站点可以正常访问，并尽量添加本站友链。修改已有信息也可以提交 Pull Request。

本地检查：`node scripts/validate.mjs`（Node.js 20 或更新版本）。
