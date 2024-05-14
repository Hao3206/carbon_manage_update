<template>
  <div class="login_container">
    <div>
      <h2>浙东企业碳管理系统</h2>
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
          <el-tab-pane label="注册" name="second">
            <el-form ref="ruleForm2" :model="register_model" :rules="rules2">
              <el-form-item prop="username">
                <el-input
                  @keyup.enter="reginsterHandler"
                  placeholder="请输入用户名/邮箱"
                  :prefix-icon="UserFilled"
                  type="text"
                  v-model="register_model.username"
                ></el-input>
              </el-form-item>
              <el-form-item prop="password">
                <el-input
                  @keyup.enter="reginsterHandler"
                  show-password
                  type="text"
                  placeholder="请输入密码"
                  v-model="register_model.password"
                ></el-input>
              </el-form-item>
              <el-form-item prop="password2">
                <el-input
                  @keyup.enter="reginsterHandler"
                  show-password
                  type="text"
                  placeholder="再次输入密码"
                  v-model="register_model.password2"
                ></el-input>
              </el-form-item>
              <el-form-item prop="invite_code">
                <el-input
                  @keyup.enter="reginsterHandler"
                  type="text"
                  placeholder="邀请码"
                  v-model="register_model.invite_code"
                ></el-input>
              </el-form-item>
              <el-form-item>
                <el-button size="small" type="primary" @click="reginsterHandler"
                  >注 册</el-button
                >
              </el-form-item>
            </el-form>
          </el-tab-pane>
          <el-tab-pane label="申请试用" name="third">
            <el-form ref="ruleForm3" :model="aplly_model" :rules="rules3">
              <el-form-item prop="contact_name">
                <el-input
                  @keyup.enter="applyHandler"
                  placeholder="请输入联系人姓名"
                  :prefix-icon="UserFilled"
                  type="text"
                  v-model="aplly_model.contact_name"
                ></el-input>
              </el-form-item>
              <el-form-item prop="contact_phone">
                <el-input
                  @keyup.enter="applyHandler"
                  type="text"
                  placeholder="申请人电话"
                  v-model="aplly_model.contact_phone"
                ></el-input>
              </el-form-item>
              <el-form-item prop="company_address">
                <el-input
                  @keyup.enter="applyHandler"
                  type="text"
                  placeholder="企业地址"
                  v-model="aplly_model.company_address"
                ></el-input>
              </el-form-item>
              <el-form-item prop="company_name">
                <el-input
                  @keyup.enter="applyHandler"
                  type="text"
                  placeholder="企业名称"
                  v-model="aplly_model.company_name"
                ></el-input>
              </el-form-item>
              <el-form-item prop="message">
                <el-input
                  @keyup.enter="applyHandler"
                  type="text"
                  placeholder="附加信息"
                  v-model="aplly_model.message"
                ></el-input>
              </el-form-item>
              <el-form-item>
                <el-button size="small" type="primary" @click="applyHandler"
                  >提交申请</el-button
                >
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>
<script>
import { UserFilled } from '@element-plus/icons-vue'
import auth from '@/utils/auth'
import { setCookie, getCookie } from '@/utils/common.js'
import { ElMessage } from 'element-plus'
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
    const validatePass = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入密码'))
      } else {
        if (this.register_model.password2 !== '') {
          this.$refs.ruleForm2.validateField('password2')
        }
        callback()
      }
    }
    const validatePass2 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请再次输入密码'))
      } else if (value !== this.register_model.password) {
        callback(new Error('两次输入密码不一致!'))
      } else {
        callback()
      }
    }
    return {
      activeName: 'first',
      UserFilled,
      rules: {
        username: {
          required: true,
          // validator: checkUserName,
          trigger: 'blur',
          message: '必填项',
        },

        password: {
          required: true,
          // validator: checkPass,
          trigger: 'blur',
          message: '必填项',
        },
      },
      login_model: {
        username: '',
        password: '',
      },
      register_model: {
        username: '',
        password: '',
        password2: '',
        invite_code: '',
      },
      rules2: {
        username: {
          required: true,
          // validator: checkUserName,
          trigger: 'blur',
          message: '必填项',
        },
        password: {
          required: true,
          validator: validatePass,
          trigger: 'blur',
        },
        password2: {
          required: true,
          validator: validatePass2,
          trigger: 'blur',
        },
        invite_code: {
          required: true,
          trigger: 'blur',
          message: '必填项',
        },
      },
      aplly_model: {
        contact_name: '',
        contact_phone: '',
        company_address: '',
        company_name: '',
        message: '',
      },
      rules3: {},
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
        auth.setRole(res.data.role)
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
      else{
        // 或者使用更简单的消息提示
        ElMessage.error('登录失败，请检查您的用户名和密码，再次尝试。');
      }
    },
    async register() {
      let res = await this.api.login.register(this.register_model)
      if (res && res.code == 200) {
        console.log(res)

        ElMessage({
          message: '提交成功',
          type: 'success',
        })
        this.activeName = 'first'
      }
    },
    async aplly() {
      let res = await this.api.login.apllyUse(this.aplly_model)
      if (res && res.code == 200) {
        console.log(res)
        ElMessage({
          message: '提交成功',
          type: 'success',
        })
      }
    },
    applyHandler() {
      this.aplly()
    },
    loginHandler() {
      this.login()
    },
    reginsterHandler() {
      this.register()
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
