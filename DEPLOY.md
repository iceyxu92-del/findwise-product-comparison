# 发布到公开地址

这个网站是纯静态页面，可以发布到 Vercel、Netlify、Cloudflare Pages 或 GitHub Pages。

## 推荐方案：Vercel

1. 打开项目目录。
2. 登录 Vercel：

```bash
vercel login
```

3. 发布：

```bash
vercel deploy --prod
```

发布成功后，终端会返回一个 `https://...vercel.app` 的公网地址。

## 备选方案：GitHub Pages

1. 新建一个 GitHub 仓库。
2. 把本目录文件推送到 `main` 分支。
3. 到仓库的 `Settings -> Pages`，选择 `Deploy from a branch`。
4. 分支选择 `main`，目录选择 `/docs`。
5. 保存后会生成公开访问地址。

## 备选方案：Netlify

1. 登录 Netlify。
2. 选择 `Add new site -> Deploy manually`。
3. 直接拖入本项目文件夹。
4. Netlify 会读取 `netlify.toml` 并发布静态站点。

## 发布前检查

```bash
npm run check
```

如果需要本地预览：

```bash
npm run start
```
