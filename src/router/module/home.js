export default [
  {
    path: "/home",
    name: "home",
    component: () => import("@/pages/home/index.vue"),
    meta: {
      // 页面标题title
      title: "首页",
    },
  },
];
