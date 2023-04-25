export default [
  {
    path: "/stage",
    name: "stage",
    component: () => import("@/pages/stage/index.vue"),
    meta: {
      // 页面标题title
      title: "碳排放工作台",
    },
  },
];
