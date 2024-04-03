<template>
  <el-header class="header">
    <div class="c-header-right">
      <!-- <div class="note">
        <el-icon :size="18" color="#333">
          <Bell />
        </el-icon>
        <span class="num">23</span>
      </div> -->
      <!-- 下拉框 -->
      <el-dropdown @command="handleCommand">
        <span class="el-dropdown-link">
          <span class="c-uname thidden">
            {{ isLogin ? userInfo.username  : '未登录' }}
          </span>
          <i class="el-icon-arrow-down el-icon--right"></i>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="out">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </el-header>
</template>
<script>
import auth from '@/utils/auth'
import { ElMessage } from 'element-plus'
export default {
  methods: {
    async handleCommand() {
      let res = await this.api.login.logout()
      if (res.code == 200) {
        auth.remove()
        auth.removeToken()
        this.$router.push('/login')
        ElMessage({
          type: 'success',
          message: res.message,
        })
      } else {
        ElMessage({
          type: '退出失败',
          message: res.message,
        })
      }
    },
    async getUserInfo() {
      let res = await this.api.login.getUserInfo()
      if (res && res.code == 200) {
        auth.set(res.data)
        Object.assign(this.userInfo, res.data)
      }
    },
  },
  created() {
    let userInfo = auth.get()
    Object.assign(this.userInfo, userInfo)
    let isLogin = auth.getToken() ? true : false
    this.isLogin = isLogin
    if (isLogin && !userInfo) {
      this.getUserInfo()
    }
  },
  data() {
    return {
      userInfo: {},
      isLogin: false
    }
  },
}
</script>
<style lang="scss" scoped>
.el-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  padding: 0;
  z-index: 3;
  background-color: #ffffff;
  color: #303030;
  height: 60px !important;
  box-shadow: rgba(0, 0, 0, 0.1) 0 0 10px;
  display: flex;
  justify-content: flex-end;
}
.c-header-con {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.c-header-txt {
  font-size: 22px;
  font-weight: bold;
  color: #6876a3;
  padding-left: 20px;
  border-right: 1px solid #e3e8f1;
  flex: 1;
  display: flex;
  align-items: center;
}
.c-header-right {
  .note {
    margin-right: 40px;
    font-size: 18px;
    position: relative;
    top: 3px;
    .num {
      position: absolute;
      top: -5px;
      right: -15px;
      background: red;
      color: #fff;
      font-size: 12px;
      text-align: center;
      padding: 0 5px;
      border-radius: 10px;
      transform: scale(0.9);
    }
  }
  display: flex;
  padding-left: 20px;
  padding-right: 20px;
  align-items: center;
  justify-content: flex-end;
}
.c-uname {
  display: inline-block;
  max-width: 120px;
}
.el-icon-arrow-down {
  position: relative;
  top: -3px;
}
</style>
