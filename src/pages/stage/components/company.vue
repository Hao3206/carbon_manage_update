<template>
  <el-dialog
    :title="!editable ? '查看企业信息' : '填报企业信息'"
    v-model="showDialog"
    width="700px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div>
      <el-form label-position="top">
        <el-form-item class="mr20" label="企业名称" prop="company_name">
          <el-input
            :readonly="!editable"
            v-model="ruleForm.company_name"
            placeholder="请输入企业名称"
          />
        </el-form-item>
        <el-form-item class="mr20" label="企业地址" prop="company_address"
          ><el-input
            :readonly="!editable"
            v-model="ruleForm.company_address"
            placeholder="请输入企业地址"
        /></el-form-item>
        <el-form-item class="mr20" label="联系人" prop="contact_person"
          ><el-input
            :readonly="!editable"
            v-model="ruleForm.contact_person"
            placeholder="请输入联系人"
        /></el-form-item>
        <el-form-item class="mr20" label="联系电话" prop="contact_phone"
          ><el-input
            :readonly="!editable"
            v-model="ruleForm.contact_phone"
            placeholder="请输入联系电话"
        /></el-form-item>
        <el-form-item
          class="mr20"
          label="年度产值（万元）"
          prop="annual_output_value"
          ><el-input
            :readonly="!editable"
            v-model="ruleForm.annual_output_value"
            type="number"
            placeholder="请输入年度产值（万元）"
        /></el-form-item>
        <el-form-item
          class="mr20"
          label="碳排放量（公吨CO₂e）"
          prop="carbon_emission"
          ><el-input
            :readonly="!editable"
            type="number"
            v-model="ruleForm.carbon_emission"
            placeholder="请输入碳排放量（公吨CO₂e）"
        /></el-form-item>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">关 闭</el-button>
        <el-button type="primary" @click="confirm()">保 存</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<script setup>
import { ElMenu, ElMessageBox } from 'element-plus'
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
  editable: {
    type: Boolean,
    default: true,
  },
})
const { proxy } = getCurrentInstance()
const emits = defineEmits(['close', 'confirm'])

const showDialog = ref(false)

const ruleForm = ref({
  company_name: '',
  company_address: '',
  contact_person: '',
  contact_phone: '',
  annual_output_value: '',
  carbon_emission: '',
  employee: '100',
})
const close = () => {
  emits('close')
}
const getCompany = async () => {
  let res = await proxy.api.stage.getCompany()
  if (res.code == 200) {
    ruleForm.value.company_name = res.data.company_name ? res.data.company_name : ''
    ruleForm.value.company_address = res.data.company_address
      ? res.data.company_address
      : ''
    ruleForm.value.contact_person = res.data.contact_person
      ? res.data.contact_person
      : ''
    ruleForm.value.contact_phone = res.data.contact_phone
      ? res.data.contact_phone
      : ''
    ruleForm.value.annual_output_value = res.data.annual_output_value
      ? res.data.annual_output_value
      : ''
    ruleForm.value.carbon_emission = res.data.carbon_emission
      ? res.data.carbon_emission
      : ''
    ruleForm.value.employee = res.data.employee ? res.data.employee : '100'
  }
}
watch(
  () => props.show,
  (value) => {
    showDialog.value = value
    if (value) {
      getCompany()
    }
  },
  { immediate: true }
)
const confirm = async () => {
  let res = await proxy.api.stage.setCompany(ruleForm.value)
  if (res && res.code == 200) {
    ElMessageBox({
      message: '保存企业信息成功',
      type: 'success',
    })
    console.log(res)
  }
  emits('close')
}
</script>
<style scoped></style>
