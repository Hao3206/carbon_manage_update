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
      <!-- 遍历菜单项 -->
      <template v-for="(item, index) in sliders" :key="index">
        <!-- 检查角色权限并显示菜单 -->
        <template v-if="hasAccess(item)">
          <el-sub-menu v-if="item.children && item.children.length > 0" :index="item.path">
            <template #title>
              <span :class="'iconfont mr10 f18 icon-icon' + index"></span>
              <span>{{ item.text }}</span>
            </template>
            <el-menu-item
              v-for="child in item.children"
              :key="child.path"
              :index="child.path"
              v-if="hasAccess(child)"
            >
              <span class="pl20">{{ child.text }}</span>
            </el-menu-item>
          </el-sub-menu>
          <el-menu-item v-else :index="item.path">
            <template #title>
              <span :class="'iconfont mr10 f18 icon-icon' + index"></span>
              <span>{{ item.text }}</span>
            </template>
          </el-menu-item>
        </template>
      </template>
    </el-menu>
  </el-aside>
</template>


<script>
import auth from '@/utils/auth'

export default {
  data() {
    return {
      // 默认显示的页面
      defaultActive: '/stage',
      currentUserRole: 'user',  // 假设当前用户的角色

      sliders: [
        {
          path: '/home',
          text: '首页',
          icon: 'shouye',
          roles:[],  // 这里定义谁可以看到

        },
        {
          path: '/stage',
          text: '碳工作台',
          roles: ['admin', 'user'],  // 这里定义谁可以看到

          // children: [
          //   {
          //     path: '/stage',
          //     text: '碳工作台',
          //   },
          //   {
          //     path: '/stage/life',
          //     text: '生命周期模型',
          //   },
          // ],
        },
        {
          path: '/examine',
          text: '组织碳盘查',
          roles: ['admin', 'user'],  // 这里定义谁可以看到

        },
        {
          path: '/life',
          text: '产品碳足迹',
          roles: ['admin', 'user'],  // 这里定义谁可以看到

        },
        {
          path: '/carbon-plan',
          text: '碳排计划管理',
          roles: ['admin', 'user'],  // 这里定义谁可以看到

        },
        {
          path: '/news',
          text: 'CBAM填报指引',
          roles: [ 'admin'],  // 这里定义谁可以看到

        },
        // {
        //   path: '/training/online',
        //   text: '碳咨询服务',
        //   children: [
        //     {
        //       path: '/training/online',
        //       text: '线上培训',
        //     },
        //     {
        //       path: '/training/offline',
        //       text: '线下培训',
        //     },
        //   ],
        // },
        {
          path: '/factor',
          text: '环境影响因子库',
          roles: [ 'admin'],  // 这里定义谁可以看到

        },
        {
          path: '/approve',
          text: '我的认证',
          roles: ['admin'],  // 这里定义谁可以看到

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
  fetchUserProfile() {
    // console.log("auth!!!!!!!!!!!!!!!!!!!!!!1")
    const result = auth.getRole()
    if (result)
    {    this.currentUserRole = result
    }
    // const result = auth.getToken()
    console.log(result)
    // console.log()
    // console.log("auth!!!!!!!!!!!!!!!!!!!!!!2")

    // this.currentUserRole = 'user'
  },

    hasAccess(item) {
      return item.roles.includes(this.currentUserRole);
    },
  },

    created() {
    // this.currentUserRole = 'user'
    this.fetchUserProfile();
  },


    // hanlderPush(path) {
    //   this.$router.push(path)
    // },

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
    height: 46px;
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
:deep() .el-menu-item {
  padding-right: 32px !important;
}
:deep() .el-menu-item.is-active:after {
  content: '';
  width: 4px;
  height: 40px;
  border-top-left-radius: 6px;
  border-bottom-left-radius: 6px;
  background: #1f4b3f;
  right: -16px;
  position: absolute;
}
:deep().el-sub-menu__title {
  line-height: 40px;
  height: 40px;
  margin-bottom: 20px;
}
</style>
