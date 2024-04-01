<template>
  <el-dialog
    title="新增|编辑公式"
    v-model="showDialog"
    width="500px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="公式类型" prop="formula_type">
          <el-select v-model="form.formula_type">
            <el-option
              v-for="item in formulaTypes"
              :key="item"
              :label="item"
              :value="item"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="公式名字" prop="formula_name">
          <el-input v-model="form.formula_name"></el-input>
        </el-form-item>
        <el-form-item label="公式内容" prop="formula_content">
          <el-input v-model="form.formula_content"></el-input>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">关 闭</el-button>
        <el-button type="primary" @click="confirm(formRef)">确 定</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<script setup>
import {
  defineProps,
  defineEmits,
  watch,
  ref,
  reactive,
  getCurrentInstance,
} from 'vue'
import { ElMessage } from 'element-plus'
const props = defineProps({
  show: {
    type: Boolean,
  },
  fid: {
    type: [Number, String],
    default: '',
  },
})
const { proxy } = getCurrentInstance()

let formRef = ref(null)
/**
 * form数据 接口数据样例
 */
const form = ref({
  formula_name: '',
  formula_content: '',
  formula_type: '',
})
const rules = reactive({
  formula_name: { required: true, message: '必填项', trigger: 'blur' },
  formula_content: { required: true, message: '必填项', trigger: 'blur' },
  formula_type: { required: true, message: '必填项', trigger: 'blur' },
})

const formulaTypes = ref(['基础公式', '碳排公式'])
const emits = defineEmits(['close', 'confirm'])
const close = () => {
  emits('close')
}
const editFormula = async () => {
  let res = await proxy.api.examine.editFormula(props.fid, form.value)
  if (res.code == 200) {
    ElMessage.success('编辑成功')
    emits('confirm')
  } else {
    ElMessage.error(res.message)
  }
}
const createFormula = async () => {
  console.log(form.value)
  let res = await proxy.api.examine.createFormula(form.value)
  if (res.code == 200) {
    ElMessage.success('编辑成功')
    emits('confirm')
  } else {
    ElMessage.error(res.message)
  }
}
const confirm = (formRef) => {
  formRef.validate((valid) => {
    if (valid) {
      console.log(props.fid)
      if (props.fid) {
        editFormula()
      } else {
        createFormula()
      }
    }
  })
}
const resetForm = () => {
  form.value = {
    formula_name: '',
    formula_content: '',
    formula_type: '',
  }
}
const showDialog = ref(false)
const getOneFormula = async () => {
  let res = await proxy.api.examine.getOneFormula(props.fid)
  if (res.code == 200) {
    form.value = res.data
  } else {
    ElMessage.error(res.message)
  }
}
watch(
  () => props.show,
  (value) => {
    resetForm()
    if(props.fid) {
        getOneFormula()
    }
    showDialog.value = value
  },
  { immediate: true }
)
</script>
<style scoped></style>
