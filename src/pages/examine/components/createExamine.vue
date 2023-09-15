<template>
  <el-dialog
    title="创建碳排核算"
    v-model="showDialog"
    width="690px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div class="c-main">
      <div class="tips">
        每个场地每年可发起一次碳排核算，你可以随时编辑当前碳排核算，上报核算数据并申请认证。
      </div>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="年份">
          <el-date-picker
            v-model="form.year"
            format="YYYY"
            type="year"
            placeholder="请选择年份"
            :disabled-date="disDate"
          />
        </el-form-item>
        <!-- <el-form-item label="年份">
          <el-input
            class="mb15"
            v-for="item in selectOptions"
            :key="item.value"
            disabled
            v-model="item.title"
            type="year"
            placeholder=""
          />
        </el-form-item> -->
        <el-form-item label="行业" prop="category">
          <el-cascader
            class="w280"
            v-model="form.category_id"
            :options="industryOptions"
            :props="casprops"
            @change="industryChange"
            placeholder="请选择行业"
            ref="industryField"
          />
          <!-- {id ,name} -->
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close(formRef)">关 闭</el-button>
        <el-button type="primary" @click="confirm(formRef)">确 定</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<script setup>
import { ElMessage } from 'element-plus'
import {
  defineProps,
  defineEmits,
  watch,
  ref,
  reactive,
  getCurrentInstance,
} from 'vue'
const props = defineProps({
  show: {
    type: Boolean,
  },
})
const { proxy } = getCurrentInstance()
const emits = defineEmits(['close', 'confirm'])
const showDialog = ref(false)
watch(
  () => props.show,
  (vlaue) => {
    showDialog.value = vlaue
  },
  { immediate: true }
)

let formRef = ref(null)
let nowYear = new Date().getFullYear()
const form = reactive({
  year: new Date(), //年份
  // standard: '', //盘查标准
  category_id: [], //行业
  category: '',
})
const rules = reactive({
  category: { required: true, message: '必填项', trigger: 'blur' },
  year: { required: true, message: '必填项', trigger: 'blur' },
})
const selectOptions = [
  { value: 1, title: 'ISO14064-1:2018' },
  { value: 2, title: '纳入全国碳交易边界的核算标准' },
  { value: 3, title: '企业温室气体排放核算方法与报告指南' },
  { value: 4, title: '核算指南(北京)' },
  { value: 5, title: '《温室气体核算体系》(GHG Protocol)' },
]
const casprops = {
  expandTrigger: 'click',
  value: 'id',
  label: 'name',
}

const industryField = ref(null)
const industryOptions = ref([])
const industryChange = (v) => {
  let node = industryField.value.getCheckedNodes()
  form.category = node[0].text
}
const getIndustrys = async () => {
  let res = await proxy.api.examine.getIndustry()
  if (res.code == 200) {
    industryOptions.value = res.data
  }
}
getIndustrys()
const saveReport = async (year) => {
  let res = await proxy.api.examine.addReport({
    ...form,
    year,
  })
  if (res.code == 200) {
    ElMessage({
      type: 'success',
      message: res.message,
    })
  } else {
    ElMessage({
      type: 'warning',
      message: res.message,
    })
  }
}
const close = () => {
  emits('close')
}
const confirm = async (formRef) => {
  await formRef.validate((valid, fields) => {
    if (valid) {
      let year = ''
      if (form.year) {
        year = new Date(form.year).getFullYear()
      }
      saveReport(year)
      emits('confirm')
    } else {
      console.log('error submit!', fields)
    }
  })
}
const disDate = (d) => {
  if (d.getFullYear() > 2023) {
    return true
  }
  return false
}
</script>
<style scoped></style>
