export default [
  {
    path: '/life',
    name: 'life',
    component: () => import('@/pages/life/index.vue'),
    meta: {
      // 页面标题title
      title: '产品碳足迹',
    },
  },
  {
    path: '/life/product',
    name: 'life-product',
    component: () => import('@/pages/life/product.vue'),
    meta: {
      // 页面标题title
      title: '产品',
    },
  },
  {
    path: '/life/detail',
    name: 'life-detail',
    component: () => import('@/pages/life/detail.vue'),
    meta: {
      // 页面标题title
      title: '产品详情',
    },
  },
]
