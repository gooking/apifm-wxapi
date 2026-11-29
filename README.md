<div align="center">

# apifm-wxapi

### api工厂 · 微信小程序 SDK

**只写前端，后台、接口、服务器全都不用管。**
开放的 SaaS 开发平台：现成的管理后台 + 全部开放的前后台接口 + 多端 SDK。

[![npm version](https://img.shields.io/npm/v/apifm-wxapi?style=for-the-badge&logo=npm&color=CB3837)](https://www.npmjs.com/package/apifm-wxapi)
[![npm downloads](https://img.shields.io/npm/dm/apifm-wxapi?style=for-the-badge&logo=npm&color=blue)](https://www.npmjs.com/package/apifm-wxapi)
[![license](https://img.shields.io/github/license/gooking/apifm-wxapi?style=for-the-badge&color=green)](LICENSE)
[![stars](https://img.shields.io/github/stars/gooking/apifm-wxapi?style=for-the-badge&logo=github)](https://github.com/gooking/apifm-wxapi)

[🌐 官方网站](https://www.it120.cc/) ·
[📖 SDK 文档](https://api.it120.cc/doc.html) ·
[🚀 5 分钟教程](https://www.yuque.com/apifm/doc/mdldsd) ·
[🧩 开源项目大全](https://www.it120.cc/help/uq920k.html) ·
[💬 联系我们](#-加入社区)

</div>

---

## ✨ 官方网站

> ## 👉 [https://www.it120.cc/](https://www.it120.cc/)
>
> 注册登录后台，即可获得专属域名（subDomain）。免费会员可直接体验。
> 官网提供 **SDK 文档说明、在线调试、AI 一键开发** 等全部能力。

## 🎯 为什么选择 api工厂

| 维度 | 传统 SaaS 产品 | **api工厂** |
| :-- | :-- | :-- |
| 产品形态 | 完整封装的系统，只能在既定功能内操作 | 灵活的开发平台，可二次开发与深度定制 |
| 自由度 | 受限于固定界面与功能模块 | 通过 SDK 快速集成功能，界面与交互完全自己定义 |
| 目标用户 | 普通用户、企业管理者 | 开发者与技术团队 |
| 接口开放度 | 通常仅开放有限接口 | 开放全部前台、后台接口，可自建后台，也可把管理功能集成进 ERP 等现有系统 |

## 🧭 工作流程

| ① 登录后台 | ② 安装 SDK | ③ 初始化并调用 | ④ 后台维护，实时生效 |
| :-: | :-: | :-: | :-: |
| 在 SaaS 后台维护商品、订单、用户、内容等数据 | `npm install apifm-wxapi` | `init()` + `setMerchantId()`，然后调用任意方法 | 后台改数据，小程序端立即同步，发布无需改代码 |

## 🌍 全端 SDK

一套数据，覆盖所有主流平台：

| 平台 | SDK | 安装 |
| :-- | :-- | :-- |
| **微信小程序**（本仓库） | [apifm-wxapi](https://github.com/gooking/apifm-wxapi) | `npm install apifm-wxapi` |
| Vue / H5 / Web | [apifm-webapi](https://github.com/gooking/apifm-webapi) | `npm install apifm-webapi` |
| 抖音小程序 | apifm-ttapi | `npm install apifm-ttapi` |
| uni-app | apifm-uniapp | `npm install apifm-uniapp` |
| Flutter | [apifm-flutter](https://github.com/gooking/apifm-flutter) | `apifm: ^0.0.5` |
| 纯 HTML | apifm.min.js | `<script src="https://www.apifm.com/apifm.min.js"></script>` |

支持：微信小程序 · 支付宝小程序 · 抖音小程序 · QQ 小程序 · H5 / Web · uni-app · Flutter · Android / iOS · 鸿蒙 HarmonyOS

---

## 🚀 快速开始（微信小程序）

### 第 0 步：获取专属域名和商户 ID

1. 登录 [管理后台](https://www.it120.cc/)
2. 左侧菜单进入 **工厂设置 → 商户信息**
3. 复制 **商户 ID** 和 **专属域名（subDomain）**

> 专属域名默认是 32 位，可以自行修改成短而好记的域名。修改后，代码里也要同步替换。

### 第 1 步：增加 npm 支持

小程序项目根目录需要存在 `package.json`，没有的话先执行：

```bash
npm init
```

### 第 2 步：安装 SDK

```bash
npm install apifm-wxapi
```

### 第 3 步：构建 npm

在微信开发者工具中点击 **工具 → 构建 npm**，提示构建成功后才能使用。

### 第 4 步：初始化并调用

`init()` 与 `setMerchantId()` 在 `app.js` 中全局执行一次即可：

```javascript
// app.js
const WXAPI = require('apifm-wxapi')
WXAPI.init('你的subDomain')
WXAPI.setMerchantId(你的商户ID)
```

之后在任意页面调用任意 SDK 方法：

```javascript
const WXAPI = require('apifm-wxapi')

const res = await WXAPI.banners()
if (res.code == 0) {
  this.setData({ banners: res.data })
}
```

上面的例子读取了后台配置的 banner 轮播图。后台发布轮播图，小程序端这样简单调用即可。

### 返回值说明

所有方法返回 Promise，数据结构为 `{ code, msg, data }`：

| 字段 | 说明 |
| :-- | :-- |
| `code` | `0` 表示成功，其他数字表示错误 |
| `msg` | `code` 不为 0 时，返回具体的错误说明 |
| `data` | `code` 为 0 时返回的业务数据 |

---

## 🤖 AI 一键开发

在你的 AI 开发工具（Cursor、Claude、Trae、Qoder、Windsurf、Codex、Kiro、Copilot）里添加下面的 MCP 配置，AI 会自动检索 SDK 方法并生成调用代码。你只需要说出需求，比如「开发一个 3 级商品分类页面」。

```json
{
  "mcpServers": {
    "api工厂": {
      "type": "http",
      "url": "https://common.apifm.com/你的subDomain/mcp/endpoint",
      "autoRecall": true
    }
  }
}
```

---

## 🧩 开源项目大全

以下项目的后端全部由 [api工厂](https://www.it120.cc/) 驱动，**无需自建服务器，克隆代码即可运行**。完整清单见 [开源项目大全](https://www.it120.cc/help/uq920k.html)。

### 快速选型

| 你的需求 | 推荐项目 |
| :-- | :-- |
| 照片浏览 / 交易（AI 人脸识别找照片） | 光影集市 |
| 盲盒交友社交小程序 | 盲盒交友（uni-app） |
| 生成 SEO 友好的纯静态官网 | 静筑 Apistatic（CLI 工具） |
| 微信小程序商城 | wechat-app-mall、天使童装、fire-shop-lite |
| 餐饮扫码点餐 | bee、面馆风格点餐 |
| 跨端商城（一套代码多端发布） | 天使童装 uni-app 版、简约商城 |
| Flutter 原生 App | apifm-flutter-demo、仿瑞幸咖啡、FireShop |
| H5 商城 | vueMinishop、v-shop |
| 企业官网 / 个人展示 | qiyeweizan、WX、moments |
| 行业场景（健身 / 棋牌室 / 酒店 / 烘焙 / 回收 / 饭卡） | 见下文行业场景 |

### 🔥 最新重点项目

| 项目 | 简介 | 地址 |
| :-- | :-- | :-- |
| **光影集市** | 摄影师上传作品，用户通过浏览或 **AI 人脸识别** 找到自己的照片，加入购物车后用账户余额支付，购买后下载原图 | [GitHub](https://github.com/gooking/photo-trading) · [码云](https://gitee.com/javazj/photo-trading) · [GitCode](https://gitcode.com/gooking2/photo-trading) |
| **盲盒交友**（uni-app） | 盲盒玩法 + 匿名社交，用户投放个人信息，其他用户消耗解锁次数随机解锁 | [GitHub](https://github.com/gooking/blindBoxDating) · [码云](https://gitee.com/javazj/blindBoxDating) · [GitCode](https://gitcode.com/gooking2/blindBoxDating) |
| **静筑 Apistatic** | CLI 工具，对接开放 API 一键生成纯静态 HTML 站点，可部署到 GitHub Pages、OSS、CDN，支持增量构建与 Nunjucks 主题 | [GitHub](https://github.com/gooking/apistatic) · [码云](https://gitee.com/javazj/apistatic) · [GitCode](https://gitcode.com/gooking2/apistatic) |

### 🟢 微信小程序

| 分类 | 项目 | 地址 |
| :-- | :-- | :-- |
| 商城 | **wechat-app-mall**（微信商城） | [GitHub](https://github.com/EastWorld/wechat-app-mall) · [码云](https://gitee.com/javazj/wechat-app-mall) · [GitCode](https://gitcode.com/gooking2/wechat-app-mall) |
| 商城 | **TianguoguoXiaopu**（天使童装） | [原版](https://github.com/walcer/TianguoguoXiaopu) · [升级改进版](https://github.com/gooking/TianguoguoXiaopu) |
| 商城 | **fire-shop-lite**（轻量商城） | [GitHub](https://github.com/thundersword/fire-shop-lite) |
| 商城 | **orange-housekeeper-applet**（橙子管家） | [码云](https://gitee.com/lanyanys/orange-housekeeper-applet) |
| 餐饮 | **bee**（扫码点餐） | [GitHub](https://github.com/woniudiancang/bee) · [码云](https://gitee.com/woniudiancang/bee) · [GitCode](https://gitcode.com/gooking2/bee) |
| 餐饮 | **面馆风格点餐小程序** | [码云](https://gitee.com/javazj/noodle_shop_procedures) |
| 餐饮 | **点餐 Demo 演示** | [GitHub](https://github.com/EastWorld/wechat-app-order) |
| 名片 | **visitingCard**（名片分享） | [GitHub](https://github.com/gooking/visitingCard) · [码云](https://gitee.com/javazj/visitingCard) · [GitCode](https://gitcode.com/gooking2/visitingCard) |
| 企业 / 个人展示 | **WX** | [GitHub](https://github.com/wangwenzhiwwz/WX) |
| 企业 / 个人展示 | **qiyeweizan**（企业微站） | [GitHub](https://github.com/gooking/qiyeweizan) · [码云](https://gitee.com/javazj/qiyeweizan) |
| 企业 / 个人展示 | **moments** | [GitHub](https://github.com/gooking/moments) · [码云](https://gitee.com/javazj/moments) |
| 行业场景 | **健身房小程序**（Fitness_wxApp） | [GitHub](https://github.com/Mocha-L/Fitness_wxApp) |
| 行业场景 | **无人棋牌室** | [GitHub](https://github.com/gooking/wurenqipai) · [码云](https://gitee.com/javazj/wurenqipai) |
| 行业场景 | **酒店客房服务小程序** | [GitHub](https://github.com/gooking/hotelRoomService) · [码云](https://gitee.com/javazj/hotelRoomService) |
| 行业场景 | **面包店风格小程序** | [GitHub](https://github.com/gooking/bread) · [码云](https://gitee.com/javazj/bread) |

### 🔵 uni-app 跨端项目

| 项目 | 地址 |
| :-- | :-- |
| **天使童装 uni-app 版**（uni-app-mall） | [GitHub](https://github.com/gooking/uni-app-mall) · [码云](https://gitee.com/javazj/uni-app-mall) |
| **简约商城**（uni-app--mini-mall） | [GitHub](https://github.com/gooking/uni-app--mini-mall) · [码云](https://gitee.com/javazj/uni-app--mini-mall) |
| **仿海底捞订座排队**（dingzuopaidui） | [GitHub](https://github.com/gooking/dingzuopaidui) · [码云](https://gitee.com/javazj/dingzuopaidui) |
| **旧物回收 / 废品回收**（recycle） | [GitHub](https://github.com/gooking/recycle) · [码云](https://gitee.com/javazj/recycle) |
| **会员卡（饭卡）储值消费系统**（mealcard） | [GitHub](https://github.com/gooking/mealcard) · [码云](https://gitee.com/javazj/mealcard) · [GitCode](https://gitcode.com/gooking2/mealcard) |
| **盲盒交友**（blindBoxDating） | 见上方「最新重点项目」 |

### 🌐 H5 项目

| 项目 | 地址 |
| :-- | :-- |
| **vueMinishop**（Vue H5 商城） | [GitHub](https://github.com/gooking/vueMinishop) · [码云](https://gitee.com/javazj/vueMinishop) |
| **v-shop**（Vue 商城） | [GitHub](https://github.com/JoeshuTT/v-shop) · [码云](https://gitee.com/joeshu/v-shop) |

### 📱 Flutter App 项目

| 项目 | 地址 |
| :-- | :-- |
| **apifm-flutter-demo**（api工厂 Flutter 示例） | [GitHub](https://github.com/gooking/apifm-flutter-demo) |
| **仿瑞幸咖啡 App**（flutter_luckin_coffee） | [GitHub](https://github.com/meetqy/flutter_luckin_coffee) · [码云](https://gitee.com/meetqy/flutter_luckin_coffee) |
| **FireShop**（Flutter 商城） | [GitHub](https://github.com/z251257144/FireShop) |

### 🧱 其他平台小程序

| 项目 | 地址 |
| :-- | :-- |
| **头条 / 抖音小程序商城**（tt-app-mall） | [GitHub](https://github.com/EastWorld/tt-app-mall) |
| **小红书小程序**（企业微站，xhs-qiyeweizan） | [GitHub](https://github.com/gooking/xhs-qiyeweizan) · [码云](https://gitee.com/javazj/xhs-qiyeweizan) |

> 📢 如果你也有接口使用 api工厂 的优秀开源前端项目，欢迎联系我们，收录进清单。

---

## 📚 相关资源

| 资源 | 链接 |
| :-- | :-- |
| 官方网站 | [www.it120.cc](https://www.it120.cc/) |
| 5 分钟使用教程 | [语雀文档](https://www.yuque.com/apifm/doc/mdldsd) |
| Demo 程序 | [apifm-wxapi-demo](https://github.com/gooking/apifm-wxapi-demo) |
| 功能说明文档 | [instructions.md](instructions.md) |
| API 接口文档 | [api.it120.cc/doc.html](https://api.it120.cc/doc.html) |
| 代码镜像 | [GitHub](https://github.com/gooking/apifm-wxapi) · [码云](https://gitee.com/javazj/apifm-wxapi) |

## 💬 加入社区

<table align="center">
  <tr>
    <th align="center">加入企业微信交流群</th>
    <th align="center">添加作者微信好友</th>
  </tr>
  <tr>
    <td align="center"><img src="https://cdn.nlark.com/yuque/0/2021/png/572726/1638925657534-e0374638-ae10-42cd-b35c-4dba633728b1.png" width="220" alt="企业微信"></td>
    <td align="center"><img src="https://cdn.nlark.com/yuque/0/2026/png/572726/1768359743269-63d05d92-d809-4b18-8465-6fa0dbc438f4.png" width="220" alt="微信好友"></td>
  </tr>
</table>

## 🛠️ 本地构建

```bash
npm install
npm run build   # 输出到 miniprogram_dist/
```

## 📄 授权协议

[MIT License](LICENSE)

<div align="center">

**如果这个项目对你有帮助，请给个 ⭐ Star 支持一下。**

[🌐 前往官网 www.it120.cc](https://www.it120.cc/)

</div>
