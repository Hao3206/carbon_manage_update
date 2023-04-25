export default [
  {
    path: "/login",
    name: "login",
    component: _ => import("@/pages/login/login.vue"),
    meta: {
      // 页面标题title
      title: '登录中心'
    }
  },
]
