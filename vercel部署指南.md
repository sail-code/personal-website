# Vercel 部署指南

## 🚀 方案一：直接导入文件夹（最简单）

### 步骤：

1. **访问 Vercel**
   - 打开 [https://vercel.com](https://vercel.com)
   - 点击 "Sign Up" 注册账号（推荐用 GitHub 账号）

2. **创建新项目**
   - 登录后点击 "Add New..." → "Project"
   - 选择 "Import Git Repository" 下方的 "Browse All Templates"
   - 或直接在首页点击 "Deploy"

3. **上传项目**
   - 将整个 `personal-website` 文件夹压缩成 `.zip`
   - 拖拽到 Vercel 部署页面
   - 或通过 GitHub Desktop 上传到 GitHub 后导入

4. **配置部署**
   - Project Name: 输入你的项目名称（如 `tamako-website`）
   - Framework Preset: 选择 "Other" 或不选
   - Root Directory: 保持默认 `./`
   - Build Command: 留空（静态网站不需要构建）
   - Output Directory: 留空

5. **点击 Deploy**
   - 等待几秒钟
   - 部署成功后会获得一个网址：`https://你的项目名.vercel.app`

---

## 🔗 方案二：通过 GitHub（推荐）

### 步骤：

1. **安装 GitHub Desktop**
   - 下载：[https://desktop.github.com](https://desktop.github.com)
   - 安装并登录你的 GitHub 账号

2. **创建 GitHub 仓库**
   - 打开 GitHub Desktop
   - File → Add Local Repository
   - 选择 `personal-website` 文件夹
   - 如果提示"不是 Git 仓库"，点击 "create a repository"

3. **提交代码**
   - 在 GitHub Desktop 中：
   - Summary: 输入 "初始化个人网站"
   - 点击 "Commit to main"
   - 点击 "Publish repository"（发布到 GitHub）
   - 取消勾选 "Keep this code private"（如果想公开）

4. **连接 Vercel**
   - 访问 [https://vercel.com](https://vercel.com)
   - 点击 "Add New..." → "Project"
   - 选择 "Import Git Repository"
   - 授权 GitHub 并选择你刚创建的仓库
   - 点击 "Deploy"

5. **完成**
   - 每次在 GitHub Desktop 中提交更新
   - Vercel 会自动重新部署！

---

## 🎯 部署后的优化

### 自定义域名（可选）
1. 在 Vercel 项目设置中点击 "Domains"
2. 添加你购买的域名（如 `tamako.com`）
3. 按照提示在域名服务商处添加 DNS 记录

### 项目设置
- **Environment Variables**: 如果有敏感信息，在这里添加
- **Build & Development Settings**: 静态网站保持默认即可
- **Git**: 可以设置自动部署的分支

---

## 📝 注意事项

1. **文件大小**
   - 确保图片文件不要太大（建议压缩）
   - 单个文件不超过 100MB

2. **访问速度**
   - Vercel 全球 CDN，中国大陆访问可能较慢
   - 可以考虑使用国内服务商（如阿里云、腾讯云）

3. **更新网站**
   - 方案一：重新上传压缩包
   - 方案二：在 GitHub Desktop 提交更改即可自动部署

---

## ❓ 常见问题

**Q: 部署失败怎么办？**
A: 检查控制台是否有 JavaScript 错误，确保所有文件路径正确

**Q: 图片不显示？**
A: 确保图片文件都在项目根目录，文件名大小写要一致

**Q: 想修改网址？**
A: 在 Vercel 项目设置 → Domains 中可以自定义

**Q: 免费吗？**
A: 个人网站完全免费，有带宽限制但足够使用

---

## 🎉 部署成功后

你的网站将获得：
- ✅ HTTPS 加密
- ✅ 全球 CDN 加速
- ✅ 自动部署
- ✅ 免费域名

**网址格式**：`https://你的项目名.vercel.app`

祝你部署顺利！🚀
