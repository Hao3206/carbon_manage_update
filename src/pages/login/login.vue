<template>
  <div class="login_container">
    <div>
      <h2>浙东碳交易台管理系统</h2>
      <el-form :model="login_model" :rules="rules">
        <el-form-item prop="username">
          <el-input
            @keyup.enter="loginHandler"
            placeholder="请输入用户名"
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
        <el-form-item>
          <el-button size="small" type="primary" @click="loginHandler"
            >sign in</el-button
          >
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>
<script>
import { UserFilled } from '@element-plus/icons-vue'
import auth from "@/utils/auth";
import { ref, reactive, getCurrentInstance } from 'vue'
import { Plus, Delete, DocumentCopy, Download } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
const { proxy } = getCurrentInstance()

const checkUserName = function (rule, value, callback) {
  let regUname = /^([a-zA-Z]|[0-9|_|\-]){4,30}$/;
  if (value.trim() === "") {
    return callback(new Error("请填写用户名"));
  } else if (!regUname.test(value)) {
    return callback(new Error("用户名只能包含英文字母，数字，下划线和中横线"));
  } else {
    callback();
  }
};
const checkPass = function (rule, value, callback) {
  let regPass = /^([a-zA-Z]|[0-9|_|\-|\*]){6,24}$/;
  if (value.trim() === "") {
    return callback(new Error("请输入密码"));
  } else if (!regPass.test(value)) {
    return callback(new Error("用户名只能包含a-z, A-Z, 0-9, _,*，长度6-24位"));
  } else {
    callback();
  }
};
export default {
  data() {
    return {
      UserFilled,
      rules: {
        username: [
          {
            required: true,
            validator: checkUserName,
            trigger: "blur",
          },
        ],
        password: [
          {
            required: true,
            validator: checkPass,
            trigger: "blur",
          },
        ],
      },
      login_model: {
        username: "",
        password: "",
      },
    };
  },
  methods: {
    async login() {
      console.log(this.login_model)
      let res = await proxy.api.login.login(this.login_model);
      console.log(res)
      //let res = await proxy.api.login.login({this.login_model})
      //console.log(res);
      // if (res && res.code == 200) {
      //   auth.set(res.data);
      //   let querys = this.$route.query;
      //   if (querys && querys.redirect) {
      //     // 跳转到refer页面
      //     this.$router.push(querys.redirect);
      //   } else {
      // this.$router.push("/stage");
        // }
      // }
    },
    loginHandler() {
      this.login();
    },
  },
};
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
  height: 350px;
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
</style>
