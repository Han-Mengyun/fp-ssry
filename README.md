vue版本请访问develop/vue分支
# 富平柿子饼 - 传统美味

一个基于 Vue 3 的食品品牌展示网站。

## 技术栈

- **Vue 3** - 使用 Composition API (`<script setup>`)
- **Vite** - 快速构建工具
- **Vue Router 4** - 前端路由
- **Swiper** - 轮播图组件
- **AOS** - 滚动动画库
- **@emailjs/browser** - 邮件发送

## 项目结构

```
src/
├── main.js                 # 应用入口
├── App.vue                 # 根组件
├── assets/style.css        # 全局样式
├── router/index.js         # 路由配置
├── components/
│   ├── NavBar.vue          # 导航栏
│   └── FooterSection.vue   # 页脚
└── views/
    ├── HomeView.vue        # 首页
    ├── HistoryView.vue     # 发展历史
    ├── GalleryView.vue     # 工艺展示
    ├── QuestView.vue       # 常见问题
    └── ContactView.vue     # 联系我们
```

## 开始使用

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 生产构建

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 页面说明

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | Hero 轮播、关于介绍、产品特色、制作工艺 |
| `/history` | 发展历史 | 时间线展示品牌发展历程 |
| `/gallery` | 工艺展示 | 图片画廊展示制作工艺 |
| `/quest` | 常见问题 | FAQ 搜索与分类筛选 |
| `/contact` | 联系我们 | 联系信息与邮件表单 |
