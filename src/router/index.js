import { createRouter, createWebHashHistory } from 'vue-router'
import auth from '@/utils/auth'
import home from './module/home'
import login from './module/login'
import stage from './module/stage'
import examine from './module/examine'
import approve from './module/approve'
import carbonPlan from './module/carbon-plan'
import training from './module/training'
import news from './module/news'
import factor from './module/factor'
import life from './module/life'

const routes = [
  {
    path: '/',
    name: 'layout',
    component: () => import('@/pages/layout/index.vue'),
    children: [
      ...home,
      ...stage,
      ...examine,
      ...approve,
      ...carbonPlan,
      ...training,
      ...news,
      ...factor,
      ...life,
    ],
    redirect: '/stage',
  },
  ...login,
  {
    path: '/not-found',
    name: 'not-found',
    component: () => import('@/pages/not-found/404.vue'),
  },
  // 找不到路由跳转到404
  {
    path: '/:pathMatch(.*)',
    redirect: '/not-found',
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  scrollBehavior(to, from, savedPosition) {
    // 始终滚动到顶部
    return { top: 0, left: 0 }
  },
  routes: routes,
})

// 动态添加路由记录
// router.addRoute('layout', {
//   path: '/not-found',
//   name: 'ceshiadd',
//   component: () => import('@/pages/not-found/404.vue'),
// })

router.beforeEach((to, from, next) => {
  /* 路由发生变化修改页面title */
  if (to.meta.title) {
    // 如果当前路由有meta值
    document.title = to.meta.title
  } else {
    // 如果没有meta值，就显示默认值
    document.title = ''
  }
  next()
})

router.beforeEach((to, from, next) => {
  let isLogin = auth.getToken() ? true : false
  if (isLogin) {
    // 已经登录
    if (to.path == '/login') {
      router.push('/stage')
    } else {
      next()
    }
  } else {
    // 未登录
    if (to.path == '/login') {
      next()
    } else {
      router.push('/login')
    }
  }
})

export default router
