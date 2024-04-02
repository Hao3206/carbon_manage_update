<template>
  <el-dialog
    title="新建产品"
    v-model="showDialog"
    width="700px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="产品类型" prop="type">
          <el-select
            v-model="form.type"
            placeholder="请选择"
            style="width: 320px"
          >
            <el-option
              v-for="item in ptypeArr"
              :key="item"
              :label="item"
              :value="item"
            />
          </el-select>
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="产品名称" prop="name">
              <el-input
                class="w300"
                v-model="form.name"
              ></el-input> </el-form-item
          ></el-col>
          <el-col :span="12">
            <el-form-item label="产品型号" prop="model">
              <el-input
                class="w300"
                v-model="form.model"
              ></el-input> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="数量" prop="quantity">
              <el-input v-model="form.quantity"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="1"></el-col>
          <el-col :span="6">
            <el-form-item :label="'单位：'+form.unit" prop="unit">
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
          <el-col :span="1"></el-col>
          <el-col :span="6">
            <el-form-item label="产品重量（kg）" prop="weight">
              <el-input v-model="form.weight"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="统计时间段" prop="timePeriod">
          <el-date-picker
            v-model="timePeriod"
            type="daterange"
            range-separator="To"
            start-placeholder="Start date"
            end-placeholder="End date"
            @change="timeChange"
          />
        </el-form-item>
        <el-form-item label="产品边界" prop="boundary">
          <el-radio-group v-model="form.boundary">
            <el-radio label="从摇篮到大门">从摇篮到大门</el-radio>
            <el-radio label="从摇篮到坟墓">从摇篮到坟墓</el-radio>
          </el-radio-group>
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
  type: {
    type: String,
    default: 'create',
  },
  curItem: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const { proxy } = getCurrentInstance()
const emits = defineEmits(['close', 'confirm'])
const casprops = {
  expandTrigger: 'click',
  value: 'label',
}
const ptypeArr = ref([])
let formRef = ref(null)
/**
 * form数据 接口数据样例
 */

const form = ref({
  type: '',
  name: '',
  model: '',
  quantity: '',
  unit: '',
  weight: '',
  timePeriod: '', //时间段逗号隔开两个时间戳
  boundary: '从摇篮到大门',
})
const rules = reactive({
  type: { required: true, message: '必填项', trigger: 'blur' },
  name: { required: true, message: '必填项', trigger: 'blur' },
  quantity: { required: true, message: '必填项', trigger: 'blur' },
  unit: { required: true, message: '必填项', trigger: 'blur' },
  model: { required: true, message: '必填项', trigger: 'blur' },
  weight: { required: true, message: '必填项', trigger: 'blur' },
  timePeriod: { required: true, message: '必填项', trigger: 'blur' },
  boundary: { required: true, message: '必填项', trigger: 'blur' },
})
// 单位
const timePeriod = ref('')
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
  form.value.unit = curLabel
}
const timeChange = (v) => {
  try {
    form.value.timePeriod = [v[0].getTime(), v[1].getTime()].join(',')
  } catch (e) {}
}

const resetForm = () => {
  form.value = {
    type: '',
    name: '',
    model: '',
    quantity: '',
    unit: '',
    weight: '',
    timePeriod: '', //时间段逗号隔开两个时间戳
    boundary: '从摇篮到坟墓',
  }
  timePeriod.value = []
}
const close = () => {
  resetForm()
  emits('close')
}
const confirm = async (formRef) => {
  formRef.validate(async (valid) => {
    if (valid) {
      if (props.type != 'edit') {
        let res = await proxy.api.life.createPro(form.value)
        if (res.code == 200) {
          resetForm()
          formRef.resetFields()
          emits('confirm')
          emits('close')
        }
        ElMessage({
          type: 'error',
          message: res.message,
        })
      } else {
        let res = await proxy.api.life.editPro(props.curItem.id, form.value)
        if (res.code == 200) {
          resetForm()
          formRef.resetFields()
          emits('confirm')
          emits('close')
        }
        ElMessage({
          type: 'error',
          message: res.message,
        })
      }
    }
  })
}
const showDialog = ref(false)

const getOneProp = async () => {
  let id = props.curItem.id
  let res = await proxy.api.life.getOnePro(id)
  if (res.code == 200) {
    let item = res.data
    // 给form赋初始值
    form.value.type = item.type
    form.value.name = item.name
    form.value.model = item.model
    form.value.quantity = item.quantity
    form.value.unit = item.unit
    form.value.weight = item.weight
    form.value.timePeriod = item.timePeriod
    let times = item.timePeriod.split(',')
    timePeriod.value = [new Date(times[0] * 1), new Date(times[1] * 1)]
  }
}
const getTypes = async () => {
  let res = await proxy.api.life.getProTypes()
  if (res.code == 200) {
    if (Object.prototype.toString.call(res.data) == '[object Array]') {
      ptypeArr.value = res.data
    }
  }
}
watch(
  () => props.show,
  (value) => {
    if (value) {
      getUnits()
      getTypes()
      resetForm()
    }
    showDialog.value = value
    if (props.type != 'create') {
      getOneProp()
    }
  },
  { immediate: true }
)
</script>
<style scoped></style>
