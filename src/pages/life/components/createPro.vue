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
            <el-form-item label="单位" prop="unit">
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
        <el-form-item label="统计时间段">
          <el-date-picker
            v-model="timePeriod"
            type="daterange"
            range-separator="To"
            start-placeholder="Start date"
            end-placeholder="End date"
            @change="timeChange"
          />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">关 闭</el-button>
        <el-button type="primary" @click="confirm()">确 定</el-button>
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
    }
  }
})
const { proxy } = getCurrentInstance()
const emits = defineEmits(['close', 'confirm'])
const casprops = {
  expandTrigger: 'click',
  value: 'label',
}
const ptypeArr = ref([
  '工业',
  '生活',
  '废弃物',
  '能源交通',
  '碳移除',
  '食品',
  '产品图片',
])
let formRef = ref(null)
/**
 * form数据 接口数据样例
 */

const form = reactive({
  type: '',
  name: '',
  model: '',
  quantity: '',
  unit: '',
  weight: '',
  timePriod: '', //时间段逗号隔开两个时间戳
})
const rules = reactive({
  type: { required: true, message: '必填项', trigger: 'blur' },
  name: { required: true, message: '必填项', trigger: 'blur' },
  quantity: { required: true, message: '必填项', trigger: 'blur' },
  unit: { required: true, message: '必填项', trigger: 'blur' },
  model: { required: true, message: '必填项', trigger: 'blur' },
  weight: { required: true, message: '必填项', trigger: 'blur' },
  timePriod: { required: true, message: '必填项', trigger: 'blur' },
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
  form.unit = curLabel
}
const timeChange = (v) => {
  try {
    form.timePriod = [v[0].getTime(), v[1].getTime()].join(',')
    console.log(form.timePriod)
  } catch (e) {}
}
const close = () => {
  emits('close')
}
const saveData = async () => {}
const confirm = () => {
  if (props.type == 'create') {
  }
  emits('close')
}
const showDialog = ref(false)

const getOneProp = async () => {
  let item = {}
  // 给form赋初始值
  form.type = item.type
  form.name = item.name
  form.model = item.model
  form.quantity = item.quantity
  form.unit = item.unit
  form.weight = item.weight
  form.timePriod = item.timePeriod ? item.timePeriod.split(',') : ''
  if (props.type != 'edit') {
    form.id = item.id
  }
}
watch(
  () => props.show,
  (value) => {
    getUnits()
    showDialog.value = value
    if (props.type != 'create') {
      getOneProp()
    }
  },
  { immediate: true }
)
</script>
<style scoped></style>
