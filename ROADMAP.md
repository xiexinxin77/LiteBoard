# LiteBoard ROADMAP

> 每完成一个 Milestone：勾选任务、写一句“踩坑/收获”，同步更新 README 的「开发进度」。

## Milestone 0：工程初始化与前后端联调跑通
- [x] 脚手架：`backend/`（Spring Boot 2.7.18 / JDK 8）+ `frontend/`（Vite + Vue 3 + Less）
- [ ] 后端：自己写一个 `GET /api/v1/ping` 接口
- [ ] 前端：在 `HomeView.vue` 里请求 `/api/v1/ping`，经 Vite 代理拿到响应并渲染
- [ ] 想清楚：开发环境为什么不需要后端配 CORS？生产环境部署时又该怎么办？

收获：

## Milestone 1：数据库设计与后端基础设施
- [ ] 确定持久层：MyBatis-Plus 还是原生 MyBatis，并说明理由
- [ ] 表结构设计（user / board / board_column / task），写入 `backend/src/main/resources/db/schema.sql`
- [ ] 统一响应体 `{ code, message, data }`
- [ ] 全局异常处理（业务异常 + 参数校验异常）

## Milestone 2：用户注册登录与 JWT 全链路鉴权
## Milestone 3：看板（Board）模块完整闭环
## Milestone 4：列（Column）与任务（Task）管理
## Milestone 5：任务同列/跨列拖拽与排序持久化
## Milestone 6：搜索筛选、样式主题与交互打磨
## Milestone 7：进阶拓展（评论功能 / Docker 部署）
