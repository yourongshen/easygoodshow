# 易选好物展台 🛒

一个基于 uni-app + Vue 3 开发的微信小程序，用于商品展示与浏览演示。

## 项目简介

本项目是一个电商风格的小程序演示项目，包含：
- 🏠 首页轮播图与商品推荐
- 📂 商品分类浏览
- ❤️ 收藏车功能
- 👤 用户中心

## 技术栈

- **框架**：uni-app (Vue 3)
- **状态管理**：Vuex
- **UI组件**：uni-ui
- **平台**：微信小程序

## 如何运行

### 1. 克隆项目

```bash
git clone https://github.com/yourongshen/easygoodshow.git
```

### 2. 导入项目

- 用 **HBuilderX** 打开项目目录
- 或用 **微信开发者工具** 直接打开 `unpackage/dist/dev/mp-weixin` 目录

### 3. 运行项目

**方式一：HBuilderX**
- 点击菜单：运行 → 运行到小程序模拟器 → 微信开发者工具

**方式二：微信开发者工具**
- 导入项目 → 选择 `unpackage/dist/dev/mp-weixin` 目录
- AppID：`wxdcdb03940cf59e8a`

## 项目结构

```
├── pages/          # 主包页面
│   ├── home/       # 首页
│   ├── cate/       # 分类
│   ├── cart/       # 收藏车
│   └── my/         # 我的
├── subpkg/         # 分包页面
│   ├── goods_detail/   # 商品详情
│   ├── goods_list/     # 商品列表
│   └── search/         # 搜索
├── components/     # 自定义组件
├── store/          # Vuex 状态管理
├── static/         # 静态资源（图片）
└── uni_modules/    # uni-ui 组件库
```

## 主要功能

- ✅ 首页轮播图展示
- ✅ 商品分类导航
- ✅ 商品列表与详情
- ✅ 收藏车管理
- ✅ 本地数据持久化

## 注意事项

> 本项目仅用于商品展示演示，不涉及真实交易功能。

## License

MIT