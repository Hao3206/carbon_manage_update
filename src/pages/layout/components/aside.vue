<template>
  <el-aside class="l-aside">
    <div class="c-logo">
      <img src="@/assets/images/logo.png" alt="" />
    </div>
    <el-menu
      router
      :default-active="defaultActive"
      background-color="#ffffff"
      text-color="#204b40"
      active-text-color="#fff"
    >
      <!-- 有二级菜单 -->
      <template v-for="(item, index) in sliders">
        <template v-if="index > 0">
          <template v-if="item.children && item.children.length > 0">
            <el-sub-menu :index="item.path" :key="index">
              <template #title>
                <span :class="'iconfont mr10 f18 icon-icon' + index"></span>
                <span>{{ item.text }}</span>
              </template>
              <el-menu-item
                v-for="child in item.children"
                :key="child.path"
                :index="child.path"
              >
                <span class="pl20">{{ child.text }}</span>
              </el-menu-item>
            </el-sub-menu>
          </template>

          <!-- 没有二级菜单 -->
          <!-- 应该是只有首页没有二级菜单 -->
          <template v-else>
            <el-menu-item :index="item.path" :key="item.path">
              <template #title>
                <span :class="'iconfont mr10 f18 icon-icon' + index"></span>
                <span>{{ item.text }}</span>
              </template>
            </el-menu-item>
          </template>
        </template>
      </template>
    </el-menu>
  </el-aside>
</template>
<script>
export default {
  data() {
    return {
      // 默认显示的页面
      defaultActive: '/home',
      sliders: [
        {
          path: '/home',
          text: '首页',
          icon: 'shouye',
        },
        {
          path: '/stage',
          text: '碳工作台',
          icon: 'dianpumokuai',
          // children: [
          //   {
          //     path: '',
          //     text: '商品分类',
          //   },
          // ],
        },
        {
          path: '/examine',
          text: '组织碳盘查',
          icon: 'dianpumokuai',
        },
        {
          path: '/carbon-plan',
          text: '碳排计划管理',
          icon: 'dianpumokuai',
        },
        {
          path: '/news',
          text: '行业资讯',
          icon: 'dianpumokuai',
        },
        {
          path: '/training/online',
          text: '碳咨询服务',
          icon: 'dianpumokuai',
          children: [
            {
              path: '/training/online',
              text: '线上培训',
              icon: 'dianpumokuai',
            },
            {
              path: '/training/offline',
              text: '线下培训',
              icon: 'dianpumokuai',
            },
          ],
        },
        {
          path: '/factor',
          text: '环境影响因子库',
          icon: 'dianpumokuai',
        },
        {
          path: '/approve',
          text: '我的认证',
          icon: 'dianpumokuai',
        },
      ],
    }
  },
  watch: {
    // 监听路由的变化
    $route: {
      handler(to) {
        let arr = to.path.split('/')
        let path = '',
          i = 0
        arr.forEach((p) => {
          if (p && !path) {
            path = p
            return false
          }
        })
        this.defaultActive = '/' + path
      },
      immediate: true,
    },
  },
  methods: {
    // hanlderPush(path) {
    //   this.$router.push(path)
    // },
  },
}
</script>
<style scoped lang="scss">
.l-aside {
  /* width: 180px !important; */
  width: 280px !important;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 5;
  overflow-x: hidden;
  overflow: auto;
  border-right: 1px solid #e3e8f1;
  background: #fff;
}
.c-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 68px;
  font-size: 20px;
  font-weight: bold;
  img {
    width: 150px;
    height: 32px;
  }
}
.el-menu {
  overflow: hidden;
  border: none;
  padding: 16px 16px 34px;
}
.el-menu-item.is-active {
  background: #204b40;
  border-radius: 5px;
  color: #fff;
}
.el-menu-item {
  line-height: 40px;
  height: 40px;
  margin-bottom: 20px;
  position: relative;
}
</style>
<style scoped>
/*  侧边栏小三角*/
:deep() .el-sub-menu .el-sub-menu__icon-arrow {
  right: 6px;
  top: 53%;
}
:deep().el-menu-item:not(.is-active):hover {
  outline: 0 !important;
  background: rgba(91, 187, 123, 0.15);
}
:deep() .el-menu-item{
  padding-right: 32px!important;
}
:deep() .el-menu-item.is-active:after {
  content: '';
  width: 4px;
  height: 40px;
  border-top-left-radius: 6px;
  border-bottom-left-radius: 6px;
  background: #1F4B3F;
  right: -16px;
  position: absolute;
}
:deep().el-sub-menu__title{
  line-height: 40px;
  height: 40px;
  margin-bottom: 20px;
}
</style>
