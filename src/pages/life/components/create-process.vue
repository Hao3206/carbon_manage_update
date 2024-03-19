<template>
  <el-dialog
    title="工序"
    v-model="showDialog"
    width="690px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="工序名称" prop="processName">
          <el-input
            class="wp100"
            placeholder="请输入"
            v-model="form.processName"
          ></el-input>
        </el-form-item>
        <div class="bg">
          <div class="part-title flex-bt">
            <div>
              <el-icon><CaretBottom /></el-icon>产出物
            </div>
            <el-icon><RefreshRight /></el-icon>
          </div>
          <el-row>
            <el-col :span="12">
              <el-form-item label="名称">
                <el-input
                  class="wp100"
                  prop="name"
                  placeholder="请输入"
                  v-model="form.name"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="占比（%）">
                <el-input
                  class="wp100"
                  prop="percent"
                  placeholder="请输入"
                  v-model="form.percent"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="数量">
                <el-input
                  class="wp100"
                  prop="data"
                  placeholder="请输入"
                  v-model="form.data"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="单位">
                <el-cascader
                  class="wp100"
                  v-model="unitV"
                  :options="unitsOptions"
                  :props="casprops"
                  @change="unitChange"
                  placeholder=""
                  :show-all-levels="false"
                  ref="unitForm"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label="数据说明 ">
            <el-input
              class="wp100"
              prop="percent"
              placeholder="请输入"
              v-model="form.descript"
            ></el-input>
          </el-form-item>
        </div>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close(formRef)">取 消</el-button>
        <el-button type="primary" @click="confirm(formRef)">保 存</el-button>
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
const casprops = {
  expandTrigger: 'click',
  value: 'label',
}
const props = defineProps({
  show: {
    type: Boolean,
  },
})
const { proxy } = getCurrentInstance()
const emits = defineEmits(['close', 'confirm'])
const close = () => {
  emits('close')
}
const confirm = () => {
  emits('close')
}
const showDialog = ref(false)
/**
 * form数据
 */

// 单位
const unitV = ref()
const unitsOptions = ref([])
const unitForm = ref(null)
const getUnits = async () => {
  let res = await proxy.api.examine.getUnits()
  if (res.code == 200) {
    unitsOptions.value = res.data
  }
}
const unitChange = (v) => {
  let node = unitForm.value.getCheckedNodes(true)
  let curLabel = node[0].label
  console.log(curLabel)
}
let formRef = ref(null)
const form = reactive({
  processName: '',
  name: '',
  percent: '',
  data: '',
  unit: '',
})
const rules = reactive({
  processName: { required: true, message: '必填项', trigger: 'blur' },
  name: { required: true, message: '必填项', trigger: 'blur' },
  percent: { required: true, message: '必填项', trigger: 'blur' },
  data: { required: true, message: '必填项', trigger: 'blur' },
  unit: { required: true, message: '必填项', trigger: 'blur' },
})
watch(
  () => props.show,
  (value) => {
    showDialog.value = value
    if (value) {
      getUnits()
    }
  },
  { immediate: true }
)
</script>
<style scoped lang="scss">
.bg {
  padding: 20px;
  background: #f2f8f1;
  border-radius: 3px;
}
.part-title {
  color: #000;
  padding-bottom: 10px;
}
:deep().el-col-6 {
  flex: 0 0 calc(25% - 10px);
}
:deep().el-row {
  justify-content: space-between;
}
:deep().el-col-12 {
  flex: 0 0 calc(50% - 10px);
}
</style>
