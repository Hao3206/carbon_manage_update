<template>
  <div>
    <div class="c-page-title">碳培训</div>
    <div class="c-card">
      <el-form
        class="flex-bt"
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
      >
        <el-form-item label="姓名" prop="name">
          <el-input
            class="mb15"
            v-model="form.name"
            type="year"
            placeholder="请输入"
          />
        </el-form-item>

        <el-form-item label="职务" prop="job">
          <el-input
            class="mb15"
            v-model="form.job"
            type="year"
            placeholder="请输入"
          />
        </el-form-item>
        <el-form-item label="企业名" prop="company">
          <el-input
            class="mb15"
            v-model="form.company"
            type="year"
            placeholder="请输入"
          />
        </el-form-item>
        <el-form-item label="电话" prop="mobile">
          <el-input
            class="mb15"
            v-model="form.mobile"
            type="year"
            placeholder="请输入"
          />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input
            class="mb15"
            v-model="form.email"
            type="year"
            placeholder="请输入"
          />
        </el-form-item>
        <el-form-item label="行业" prop="industry">
          <el-cascader
            class="wp"
            v-model="form.industry"
            :options="industryOptions"
            :props="casprops"
            @change="industryChange"
            placeholder="请选择行业"
          />
        </el-form-item>
        <el-form-item class="wp" label="培训需求" prop="name">
          <el-input
            class="mb15"
            type="textarea"
            v-model="form.demand"
            placeholder="请输入"
          />
        </el-form-item>
      </el-form>
      <div class="flex-l">
        <el-button type="primary" @click="saveInfo">保 存</el-button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, getCurrentInstance } from 'vue'
import { ElMessage } from 'element-plus'
const { proxy } = getCurrentInstance()
const form = ref({
  name: '',
  job: '',
  company: '',
  mobile: '',
  email: '',
  industry: '',
  demand: '',
})
const rules = ref({
  name: { required: true, message: '必填项', trigger: 'blur' },
  job: { required: true, message: '必填项', trigger: 'blur' },
  company: { required: true, message: '必填项', trigger: 'blur' },
  company: { required: true, message: '必填项', trigger: 'blur' },
  email: { required: true, message: '必填项', trigger: 'blur' },
  mobile: { required: true, message: '必填项', trigger: 'blur' },
  industry: { required: true, message: '必填项', trigger: 'blur' },
  demand: { required: true, message: '必填项', trigger: 'blur' },
})

const casprops = {
  expandTrigger: 'click',
  value: 'id',
  label: 'name',
}
const industryOptions = proxy.constants.industryOptions
const industryChange = (v) => {
  console.log(v)
}
let formRef = ref(null)
const saveInfo = () => {
  formRef.value.validate((valid, fields) => {
    if (valid) {
      // 可以在这里ajax 或者发射到父级ajax
      // console.log({ ...form, year })
      ElMessage({
        type: 'success',
        message: '保存成功',
      })
      emits('confirm', { ...form, year })
    } else {
      console.log('error submit!', fields)
    }
  })
}
</script>
<style lang="scss" scoped>
.c-list {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  .c-cell {
    flex: calc(50% - 12px) 0 0;
    border: 1px solid #efefef;
    border-radius: 6px;
    padding: 4px 20px 10px;
    margin-bottom: 20px;
    .title {
      font-weight: 400;
      font-size: 18px;
      line-height: 25px;
      color: #000000;
      padding: 13px 0;
    }
    .desc {
      font-weight: 400;
      font-size: 14px;
      line-height: 24px;
      /* 弱化处理颜色 */
      color: rgba(128, 128, 128, 0.8);
      height: 42px;
      overflow: hidden;
    }
  }
}
</style>
<style scoped>
.flex-bt {
  flex-wrap: wrap;
}
:deep().el-form-item {
  /* padding-top: 20px;
  display: flex; */
  flex: calc(50% - 12px) 0 0;
}
:deep().wp.el-form-item {
  flex: 100% 0 0;
}
</style>
