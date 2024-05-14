export default [
  {
    path: "/approve",
    name: "approve",
    component: () => import("@/pages/approve/index.vue"),
    meta: {
      // 页面标题title
      title: "我的认证",
    },
  },
  {
    path: "/approve/create",
    name: "approveCreate",
    component: () => import("@/pages/approve/create.vue"),
    meta: {
      // 页面标题title
      title: "认证",
    },
  },
  {
    path: "/approve/edit/:id",
    name: "approveEdit",
    component: () => import("@/pages/approve/edit.vue"),
    meta: {
      // 页面标题title
      title: "认证详情",
    },
  },
];
