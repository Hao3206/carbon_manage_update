<template>
  <el-dialog
    title="新增因子库"
    v-model="showDialog"
    width="690px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-row>
          <el-col :span="12">
            <el-form-item label="因子库类型">
              <el-select
                class="w280"
                v-model="form.type"
                placeholder="因子库类型"
                :disabled="props.type == 'preview'"
              >
                <el-option
                  v-for="item in typeOptions"
                  :key="item.value"
                  :label="item.title"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="因子库名称" prop="nameAbbrEn">
              <el-input
                :disabled="props.type == 'preview'"
                class="w280"
                v-model="form.nameAbbrEn"
                placeholder="请输入"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="因子库版本">
              <el-input
                :disabled="props.type == 'preview'"
                class="w280"
                v-model="form.version"
                placeholder="请输入"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="版本特性">
              <el-input
                :disabled="props.type == 'preview'"
                class="w280"
                v-model="form.versionCharacteristic"
                placeholder="请输入"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="版本所有人">
              <el-input
                :disabled="props.type == 'preview'"
                class="w280"
                v-model="form.version"
                placeholder="请输入"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="因子库发布时间">
              <el-date-picker
                :disabled="props.type == 'preview'"
                class="w280"
                v-model="form.publishTime"
                type="date"
                placeholder="请选择发布时间"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="资源地址URL">
              <el-input
                :disabled="props.type == 'preview'"
                v-model="form.sourceUrl"
                placeholder="请输入"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="使用建议">
              <el-input
                :disabled="props.type == 'preview'"
                type="textarea"
                v-model="form.advice"
                placeholder="请输入"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">取 消</el-button>
        <el-button type="primary" @click="confirm(formRef)">下一步</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<script setup>
import { defineProps, defineEmits, watch, ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const props = defineProps({
  show: {
    type: Boolean,
  },
  type: {
    type: String,
    default: 'preview',
  },
})
const formRef = ref(null)
const emits = defineEmits(['close', 'confirm'])
const close = () => {
  emits('close')
}
const confirm = async (formRef) => {
  await formRef.validate((valid, fields) => {
    if (valid) {
      console.log('submit!')
      let publishTime = new Date(form.publishTime).getTime()
      emits('confirm', { ...form, publishTime })
      router.push({
        name: 'factorDetail',
      })
    } else {
      console.log('error submit!', fields)
    }
  })
}
const showDialog = ref(false)
watch(
  () => props.show,
  (vlaue) => {
    showDialog.value = vlaue
  },
  { immediate: true }
)
const typeOptions = ref([
  {
    value: 'default',
    title: '预置',
  },
  {
    value: 'custom',
    title: '用户自定义',
  },
])
const rules = ref({
  nameAbbrEn: { required: true, message: '必填项', trigger: 'blur' },
})
const form = ref({
  type: 'default',
  nameAbbrEn: '',
  version: '',
  versionCharacteristic: '',
  publishTime: '',
  sourceUrl: '',
  advice: '',
})
</script>
<style scoped></style>
