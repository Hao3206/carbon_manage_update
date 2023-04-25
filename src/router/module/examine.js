export default [
  {
    path: "/examine",
    name: "examine",
    component: () => import("@/pages/examine/index.vue"),
    meta: {
      // 页面标题title
      title: "碳排放盘查",
    },
  },
];
