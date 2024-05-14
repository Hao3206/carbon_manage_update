export default [
  {
    path: "/news",
    name: "news",
    component: () => import("@/pages/news/index.vue"),
    meta: {
      // 页面标题title
      title: "CBAM填报指引",
    },
  },
];
