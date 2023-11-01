<template>
  <div class="login_container">
    <div>
      <h2>欢迎使用浙东碳交易台管理系统</h2>
      <div class="wp">
        <el-tabs v-model="activeName" class="" @tab-click="handleChangeTab">
          <el-tab-pane label="登录" name="first">
            <el-form :model="login_model" :rules="rules">
              <el-form-item class="mb20" prop="username">
                <el-input
                  @keyup.enter="loginHandler"
                  placeholder="请输入用户名/邮箱"
                  :prefix-icon="UserFilled"
                  type="text"
                  v-model="login_model.username"
                ></el-input>
              </el-form-item>
              <el-form-item prop="password">
                <el-input
                  @keyup.enter="loginHandler"
                  show-password
                  type="text"
                  placeholder="请输入密码"
                  v-model="login_model.password"
                ></el-input>
              </el-form-item>
              <div class="wp flex-bt">
                <el-checkbox>在此设备记住我</el-checkbox>
                <el-link>忘记密码？</el-link>
              </div>
              <el-form-item>
                <el-button size="small" type="primary" @click="loginHandler"
                  >登 录</el-button
                >
              </el-form-item>
            </el-form>
            <div class="wp clor-999 flex-l">
              没有账号？<el-link type="primary">立即注册</el-link>
            </div>
          </el-tab-pane>
          <el-tab-pane label="注册" name="second"> 注册 </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>
<script>
import { UserFilled } from '@element-plus/icons-vue'
import auth from '@/utils/auth'
import { setCookie, getCookie } from '@/utils/common.js'
const checkUserName = function (rule, value, callback) {
  let regUname = /^([a-zA-Z]|[0-9|_|\-]){4,30}$/
  if (value.trim() === '') {
    return callback(new Error('请填写用户名'))
  } else if (!regUname.test(value)) {
    return callback(new Error('用户名只能包含英文字母，数字，下划线和中横线'))
  } else {
    callback()
  }
}
const checkPass = function (rule, value, callback) {
  let regPass = /^([a-zA-Z]|[0-9|_|\-|\*]){6,24}$/
  if (value.trim() === '') {
    return callback(new Error('请输入密码'))
  } else if (!regPass.test(value)) {
    return callback(new Error('密码只能包含a-z, A-Z, 0-9, _,*，长度6-24位'))
  } else {
    callback()
  }
}
export default {
  data() {
    return {
      activeName: 'first',
      UserFilled,
      rules: {
        username: {
          required: true,
          // validator: checkUserName,
          trigger: 'blur',
        },

        password: {
          required: true,
          // validator: checkPass,
          trigger: 'blur',
        },
      },
      login_model: {
        username: '',
        password: '',
      },
    }
  },
  mounted() {
    this.login_model.username = getCookie('CARBON_TRADE_USER_NAME')
    this.login_model.password = getCookie('CARBON_TRADE_PASSWORD')
  },
  methods: {
    handleChangeTab(t) {
      this.activeName = t.name
    },
    async getUserInfo() {
      let res = await this.api.login.getUserInfo()
      if (res && res.code == 200) {
        auth.set(res.data)
      }
    },
    async login() {
      let res = await this.api.login.userLoginInfo(this.login_model)
      if (res && res.code == 200) {
        console.log(res.data.access_token)
        auth.setToken(res.data.access_token)
        this.getUserInfo()
        // 记住账号密码
        setCookie('CARBON_TRADE_USER_NAME', this.login_model.username)
        setCookie('CARBON_TRADE_PASSWORD', this.login_model.password)
        let querys = this.$route.query
        if (querys && querys.redirect) {
          // 跳转到refer页面
          this.$router.push(querys.redirect)
        } else {
          this.$router.push('/stage')
        }
      }
    },
    loginHandler() {
      this.login()
    },
  },
}
</script>
<style lang="scss" scoped>
.login_container {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f2f2f2;
}
.login_container > div {
  width: 550px;
  height: 420px;
  padding: 30px;
  background: #fff;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.login_container form {
  width: 100%;
}

.login_container h2 {
  margin-top: 10px;
  margin-bottom: 26px;
  color: #333;
  font-size: 30px;
}
.login_container .el-form-item__content .el-button {
  width: 100%;
}
.el-button {
  margin-top: 20px;
  height: 46px;
  font-size: 18px;
}
.clor-999 {
  color: #999;
}
</style>
