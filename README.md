# PriceHunter 前端

基于 React + Vite 构建的商品价格比较分析界面。

## 技术栈

| 技术 | 用途 |
|---|---|
| React 18 | UI 框架 |
| Vite 5 | 构建工具 |
| React Router 6 | 路由 |
| Axios | HTTP 客户端 |
| 原生 CSS | 样式（无 UI 框架依赖） |

## 快速开始

```bash
# 安装依赖
yarn install

# 开发模式（http://localhost:3000）
yarn dev

# 构建生产版本（输出至 dist/）
yarn build
```

## 页面路由

| 路径 | 说明 |
|---|---|
| `/` | 首页：搜索、查看分析结果、任务监控 |
| `/history` | 历史记录：查看过往分析，点击可跳回首页重新展示 |

## 首页布局

```
┌─────────────────────────────────────────┐
│  搜索框 + 筛选条件（品牌/价格/评分）      │
│  [查询]  [🕷️ 重新爬取]  [📊 重新分析]   │
└─────────────────────────────────────────┘
  [🔍 搜索结果]  [📊 任务监控]    ← Tab 切换

  搜索结果 Tab          任务监控 Tab
  ─ AI 分析摘要         ─ 数据统计（商品数/分析次数）
  ─ 推荐首选            ─ 最近任务列表及状态
  ─ 全部产品对比
```

## 项目结构

```
frontend-developer/
├── index.html
├── package.json
├── vite.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              # 入口
    ├── App.jsx               # 根组件，路由 + ToastProvider
    ├── index.css             # 全局样式
    ├── api.js                # API 封装
    ├── components/
    │   ├── Navbar.jsx        # 顶部导航
    │   ├── ProductCard.jsx   # 商品卡片
    │   ├── TaskStatus.jsx    # 任务状态标签
    │   ├── Toast.jsx         # 通知提示（ToastProvider + useToast）
    │   ├── SearchResult.jsx  # 搜索结果 Tab 内容
    │   └── TaskMonitor.jsx   # 任务监控 Tab 内容
    └── pages/
        ├── Home.jsx          # 首页（状态管理 + 布局）
        └── History.jsx       # 分析历史页
```

## 代理配置

`vite.config.js` 已配置开发代理：

```
前端 /api/* → 后端 http://localhost:8000/api/*
```

开发环境无需处理跨域问题。

## 界面特性

- 响应式设计，支持手机和桌面
- Toast 通知替代原生 `alert()`，右上角弹出，3 秒自动消失
- 商品自动标记：综合最佳 / 最低价 / 最高评分 / 性价比
- 可视化评分进度条
- 实时任务状态（等待中 / 运行中 / 已完成 / 失败）
- 点击"重新爬取/分析"后自动切换到任务监控 Tab
