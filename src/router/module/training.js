export default [
  {
    path: "/training/online",
    name: "trainingOnline",
    component: () => import("@/pages/training/online/index.vue"),
    meta: {
      // 页面标题title
      title: "线上培训",
    },
  },
  {
    path: "/training/offline",
    name: "trainingOffline",
    component: () => import("@/pages/training/offline/index.vue"),
    meta: {
      // 页面标题title
      title: "线下培训",
    },
  },
];
