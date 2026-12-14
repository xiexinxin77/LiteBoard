# LiteBoard

一个基于 **Java 8 (Spring Boot 2.7)** + **Vue 3 (JavaScript + Less)** 前后端分离架构的轻量级任务看板应用（Mini Trello）。

> 本项目为个人全栈实战练手项目，采用“AI 架构指导 & Code Review + 独立手写全部代码”的模式完成。

## 核心功能（MVP）

- **用户认证**：注册、登录（JWT 无状态鉴权 + BCrypt 加密）、登录态路由守卫
- **看板管理（Board）**：个人看板列表、创建/重命名/删除看板、归属权越权防护
- **列/泳道管理（Column）**：自定义看板列（如待办 / 进行中 / 已完成）的增删改
- **任务卡片（Task）**：任务创建、详情编辑（标题、描述、优先级、截止日期）、删除
- **拖拽与排序**：支持同列上下排序与跨列拖拽流转状态，并持久化到数据库
- **搜索与筛选**：按关键字、优先级快速过滤看板任务

## 技术栈

| 端 | 技术选型 |
| :--- | :--- |
| **后端** | JDK 8、Spring Boot 2.7.18、Maven、MySQL 8.0、MyBatis-Plus、JWT、Spring Validation (`javax.validation`) |
| **前端** | Vue 3 (`<script setup>` + JS)、Vite、Vue Router 4、Pinia、Axios、Less、Element Plus |

## 项目结构

```text
liteboard/
├── backend/                # Spring Boot 2.7 后端工程（JDK 8）
│   ├── src/main/java/      # 业务源码
│   ├── src/main/resources/ # 配置文件与 SQL 脚本
│   └── pom.xml
├── frontend/               # Vue 3 + Vite + Less 前端工程
│   ├── src/
│   │   ├── api/            # Axios 接口封装
│   │   ├── assets/         # 静态资源与全局 Less 变量/Mixin
│   │   ├── components/     # 公共与业务组件
│   │   ├── router/         # 路由与导航守卫
│   │   ├── stores/         # Pinia 状态管理
│   │   └── views/          # 页面视图
│   └── package.json
└── README.md
```

## 本地运行指南

### 环境要求
- JDK 8
- Maven 3.6+
- MySQL 8.0+
- Node.js 18+

### 1. 启动后端
```bash
cd backend
# 1. 创建数据库 liteboard 并导入初始化 SQL
# 2. 在 src/main/resources/application.yml 中配置本地 MySQL 账号密码
mvn spring-boot:run
```
后端默认运行在 `http://localhost:8080`。

### 2. 启动前端
```bash
cd frontend
npm install
npm run dev
```
前端默认运行在 `http://localhost:5173`（已通过 Vite 代理转发 `/api` 请求至后端）。

## 开发进度

- [ ] **Milestone 0**：工程初始化与前后端联调跑通
- [ ] **Milestone 1**：数据库设计与后端基础设施（统一返回体 / 全局异常处理）
- [ ] **Milestone 2**：用户注册登录与 JWT 全链路鉴权
- [ ] **Milestone 3**：看板（Board）模块完整闭环
- [ ] **Milestone 4**：看板核心视图——列（Column）与任务（Task）管理
- [ ] **Milestone 5**：任务同列/跨列拖拽与排序持久化
- [ ] **Milestone 6**：搜索筛选、样式主题与交互打磨
- [ ] **Milestone 7**：进阶拓展（评论功能 / Docker 部署）
