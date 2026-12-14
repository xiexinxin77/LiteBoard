---

### 文档 2：`ROADMAP.md`（分阶段里程碑与进度追踪）

在 Claude Project 知识库中再添加一份文本内容，标题填 `ROADMAP.md`，粘贴以下内容：

```markdown
# LiteBoard 开发路线图（ROADMAP）

> 规则：每完成一个 Milestone，须通过 Claude 的 Code Review 和原理问答验收，再将状态改为 `[x]` 并新开一个对话进入下一阶段。

## Milestone 0：工程初始化与前后端联调跑通
- [ ] 本地新建 `liteboard` 仓库（包含 `backend/` 和 `frontend/`）并推送到 GitHub
- [ ] 初始化 Spring Boot 2.7.18 项目（确认 JDK 8 编译运行正常）
- [ ] 初始化 Vue 3 + Vite + Less 项目（确认全局 Less 变量可正常引入）
- [ ] 配置 Vite 代理解决本地跨域，前端成功调用后端 `GET /api/v1/health` 并在页面展示结果
- **核心知识点**：Maven 依赖管理、Vite 代理原理 vs 后端 CORS、前后端联调排查

## Milestone 1：数据库设计与后端基础设施搭建
- [ ] 自主设计 4 张核心表：`sys_user`、`board`、`board_column`、`task`（含主外键、索引、时间字段）
- [ ] 搭建统一返回体 `Result<T>`、业务异常类 `BusinessException`、全局异常处理器 `@RestControllerAdvice`
- [ ] 配置 MyBatis-Plus（或 MyBatis）并完成数据库连接测试
- **核心知识点**：关系型数据库表设计、规范化异常处理、Spring Boot 分层架构（Controller/Service/Mapper）

## Milestone 2：用户认证与登录态全链路
- [ ] 后端：实现注册（BCrypt 加密、用户名查重）、登录（签发 JWT）接口
- [ ] 后端：编写 JWT 校验拦截器 + `UserContext`（基于 `ThreadLocal`，注意防内存泄漏！）
- [ ] 前端：封装 Axios 实例（请求拦截自动带 Token、响应拦截统一处理 401 与错误提示）
- [ ] 前端：编写 Pinia `userStore`、路由守卫（未登录拦截跳转登录页）
- [ ] 前端：使用 Less 编写干净美观的登录/注册页面
- **核心知识点**：JWT 原理、密码加盐哈希、ThreadLocal 清理机制、Axios 拦截器、Vue Router 导航守卫

## Milestone 3：看板（Board）模块完整闭环
- [ ] 后端：实现看板的 CRUD 接口，严格校验归属权（防越权访问）
- [ ] 前端：开发顶部导航栏 + 看板列表页（卡片网格布局）
- [ ] 前端：实现新建/编辑/删除看板交互，点击看板跳转 `/board/:id`
- **核心知识点**：RESTful 设计、DTO 与 Entity 分离、参数校验（`@Valid`）、Vue 3 动态路由与组件通信

## Milestone 4：看板核心视图——列（Column）与任务（Task）管理
- [ ] 后端：实现看板详情聚合查询（一次返回看板下的所有列及其有序任务列表）
- [ ] 后端：实现列（Column）的增删改接口（注意删除列时级联处理任务的事务控制）
- [ ] 后端：实现任务（Task）的增删改接口（标题、描述、优先级、截止日期）
- [ ] 前端：使用 Flexbox + Less 实现横向滚动看板布局与卡片样式（按优先级区分颜色标签）
- [ ] 前端：实现任务详情弹窗/抽屉，支持编辑与保存
- **核心知识点**：多表聚合组装（避免 N+1 查询）、`@Transactional` 事务、Vue 3 响应式数据更新、Less 变量与 Mixin

## Milestone 5：核心亮点——任务拖拽与排序持久化
- [ ] 设计任务排序持久化方案（例如顺序重排或间距法，与导师讨论选型）
- [ ] 后端：实现任务移动接口（支持同列调序 & 跨列移动，保证事务一致性）
- [ ] 前端：集成拖拽能力（原生 HTML5 Drag & Drop 或 `vuedraggable`），实现顺滑的跨列拖拽
- [ ] 前端：实现乐观更新（拖拽后界面立即生效，若后端报错则回滚）
- **核心知识点**：排序算法权衡、数据库事务边界、前端交互状态同步与异常回滚

## Milestone 6：体验打磨、搜索筛选与代码重构
- [ ] 前端：看板顶部增加搜索框与优先级筛选器（使用 `computed` 衍生过滤数据）
- [ ] 前端：补齐 Loading 状态、空数据占位提示、操作二次确认
- [ ] 前端：抽离 Less 主题变量（可选加餐：实现浅色/深色模式切换）
- [ ] 全局 Code Review：复查 NPE 风险、SQL 索引、代码整洁度并完善 `README.md`

## Milestone 7（进阶加餐，MVP 完成后可选）
- [ ] 任务详情页增加评论功能
- [ ] 看板支持背景色/封面自定义
- [ ] 使用 Docker Compose 一键打包部署前后端 + MySQL

---

## 学习笔记与踩坑记录
（每完成一个 Milestone，把你踩过的最印象深刻的坑记录在这里）
- M0：
- M1：
