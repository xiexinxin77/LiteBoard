import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    // 路由懒加载：页面组件按需打包
    component: () => import('@/views/HomeView.vue')
  }
  // TODO(M2)：登录 / 注册页路由，以及 beforeEach 登录态守卫
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
