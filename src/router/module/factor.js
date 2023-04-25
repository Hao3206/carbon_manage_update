export default [
  {
    path: "/factor",
    name: "factor",
    component: () => import("@/pages/factor/index.vue"),
    meta: {
      // 页面标题title
      title: "环境影响因子",
    },
  },
  {
    path: "/factor/library-detail",
    name: "factorDetail",
    component: () => import("@/pages/factor/library-detail.vue"),
    meta: {
      // 页面标题title
      title: "环境影响因子",
    },
  },
  {
    path: "/factor/factor-detail",
    name: "factorFactorDetail",
    component: () => import("@/pages/factor/factor-detail.vue"),
    meta: {
      // 页面标题title
      title: "环境影响因子",
    },
  },
];
