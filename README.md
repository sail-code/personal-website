# Tamako的个人网站 💗

一个充满二次元风格的个人网站，展示B站视频和个人动态。

## ✨ 功能特点

- 🎨 精美的二次元风格设计
- 💗 可爱的粉色系配色
- 🎬 B站视频展示（投稿&收藏）
- 📱 完全响应式设计，支持所有设备
- ✨ 流畅的动画效果和交互
- 🌟 星空背景装饰
- 🔗 一键跳转B站主页

## 🛠️ 技术栈

- **HTML5** - 网页结构
- **CSS3** - 样式设计（Flexbox、Grid、动画、渐变）
- **原生 JavaScript (ES6+)** - 交互功能
- **Font Awesome 6** - 图标库
- **Intersection Observer API** - 滚动动画

## 📁 项目结构

```
personal-website/
├── index.html          # 主HTML文件
├── styles.css          # 样式文件
├── script.js           # JavaScript交互脚本
├── avatar.jpg          # 个人头像（需自行添加）
├── 使用说明.md         # 详细使用说明
└── README.md           # 项目说明文档（本文件）
```

## 🚀 快速开始

### 1. 设置头像

将你的动漫头像图片命名为 `avatar.jpg`，放在项目根目录。

### 2. 配置B站链接

在 `index.html` 第 44 行，将 `YOUR_UID` 替换为你的B站UID：
```html
<a href="https://space.bilibili.com/YOUR_UID" target="_blank" class="bilibili-btn">
```

### 3. 添加视频

修改 `index.html` 中的视频卡片，替换：
- 视频链接
- 封面图片
- 标题、播放量、评论数等信息

详细说明请查看 [使用说明.md](使用说明.md)

### 4. 本地预览

**方法一：直接打开**
双击 `index.html` 文件在浏览器中打开。

**方法二：本地服务器（推荐）**
```bash
# 使用 Python
python -m http.server 8000

# 或使用 Node.js
npx serve
```
然后访问 `http://localhost:8000`

### 5. 部署上线

推荐平台：
- **GitHub Pages** - 免费，简单
- **Netlify** - 免费，功能强大
- **Vercel** - 免费，速度快
- **Cloudflare Pages** - 免费，全球CDN

## 🎨 自定义配置

### 修改配色主题

在 `styles.css` 第 10-19 行：

```css
:root {
    --primary-color: #FF69B4;      /* 主色调（粉色） */
    --secondary-color: #87CEEB;    /* 次色调（天蓝） */
    --accent-color: #FFB6C1;       /* 强调色 */
    --dark-color: #2C3E50;         /* 深色文字 */
    --light-color: #FFF5F7;        /* 浅色背景 */
}
```

### 动态添加视频

在 `script.js` 中使用 `addVideo()` 函数：

```javascript
const video = {
    url: 'https://www.bilibili.com/video/BV号',
    cover: '封面图片链接',
    duration: '10:30',
    title: '视频标题',
    views: '1.2万',
    comments: '233',
    date: '2天前'
};
addVideo('myVideos', video);
```

## 📌 当前进度

### 已完成
- ✅ 第一板块：关于我
  - ✅ 个人头像展示
  - ✅ B站主页跳转按钮（二次元风格）
  - ✅ 我的投稿展示
  - ✅ 我的收藏展示
  - ✅ 视频封面和信息展示
  - ✅ 点击跳转到B站功能

### 待开发
- ⏳ 第二板块：记录
  - ⏳ 日记/博客系统
  - ⏳ 相册展示
  - ⏳ 时间线功能

## 🌐 浏览器支持

- ✅ Chrome / Edge（推荐）
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## 📱 响应式设计

- 💻 桌面端：完整体验
- 📱 平板：优化布局
- 📱 手机：单列展示

## 💡 技术亮点

1. **纯静态网站** - 无需后端，易于部署
2. **模块化设计** - 易于维护和扩展
3. **动画效果** - 使用CSS3和JavaScript实现流畅动画
4. **Intersection Observer** - 优化性能的滚动动画
5. **响应式布局** - CSS Grid + Flexbox

## 📖 更多帮助

详细的使用说明请查看 [使用说明.md](使用说明.md)

## 📄 开源协议

MIT License - 可自由使用和修改

## 🙏 致谢

- Font Awesome - 图标库
- Bilibili - 视频平台
- 所有二次元爱好者 💗

---

**Made with 💗 by Tamako**

如有问题或建议，欢迎交流！✨
