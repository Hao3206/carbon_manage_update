<template>
  <el-dialog
    title="设施/活动配置"
    v-model="showDialog"
    width="690px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div class="c-main">
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <div>
          <div class="part-title">
            模板选择<span @click="openTemp" class="edit-icon-wrap ml20 color-999 f14"
              ><div class="edit-icon"></div>
              编辑模版</span
            >
          </div>
          <el-row>
            <el-col :span="24">
              <el-form-item label="" prop="templates">
                <el-cascader
                  class="w280"
                  v-model="form.templates"
                  :options="templatesOptions"
                  :props="casprops"
                  @change="templatesChange"
                  placeholder=""
                  :show-all-levels="false"
                  ref="templatesCats"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div fill>
          <div class="part-title">数据填报</div>
          <el-row>
            <el-col :span="24">
              <el-table class="mb20" :data="tableData" style="width: 100%">
                <el-table-column
                  prop="item1"
                  :show-overflow-tooltip="true"
                  label=""
                />
                <el-table-column
                  prop="item2"
                  :show-overflow-tooltip="true"
                  label=""
                />
                <el-table-column
                  prop="item3"
                  :show-overflow-tooltip="true"
                  label=""
                />
                <el-table-column
                  prop="item4"
                  :show-overflow-tooltip="true"
                  label=""
                /><el-table-column
                  prop="item5"
                  :show-overflow-tooltip="true"
                  label=""
                />
                <el-table-column
                  prop="item6"
                  :show-overflow-tooltip="true"
                  label=""
                />
              </el-table>
            </el-col>
          </el-row>
        </div>
        <div fill>
          <div class="part-title">
            <div>碳排数据预览</div>
          </div>
          <el-row>
            <el-col :span="12">
              <el-form-item label="计算公式" prop="dataType">
                <el-select
                  class="w280"
                  v-model="form.dataType"
                  placeholder="请选择计算公式"
                >
                  <el-option
                    v-for="item in dataTypeOptions"
                    :key="item.value"
                    :label="item.title"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公式预览" prop="dataType">
                <el-input class="w280" v-model="form.dataType"> </el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="计算过程预览" prop="dataType">
                <el-input v-model="form.dataType"> </el-input> </el-form-item
            ></el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="碳排结果" prop="dataType">
                <el-input v-model="form.dataType"> </el-input> </el-form-item
            ></el-col>
          </el-row>
        </div>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">取 消</el-button>
        <el-button type="primary" @click="confirm(formRef)">保 存</el-button>
      </span>
    </template>
  </el-dialog>
  <editTemplate
    :show="showTemp"
    @close="cancelTemp"
    @confirm="saveTemp"
  ></editTemplate>
</template>
<script setup>
import { defineProps, defineEmits, watch, ref, reactive } from 'vue'
import editTemplate from './editTemplate.vue'
const props = defineProps({
  show: {
    type: Boolean,
  },
})
const emits = defineEmits(['close', 'confirm'])
const close = () => {
  emits('close')
}
let formRef = ref(null)
let templatesCats = ref(null)
const confirm = async (formRef) => {
  // .await formEl
  await formRef.validate((valid, fields) => {
    if (valid) {
      console.log('submit!')
      emits('confirm', form)
    } else {
      console.log('error submit!', fields)
    }
  })
  // emits('close')
}
const showDialog = ref(false)
watch(
  () => props.show,
  (vlaue) => {
    showDialog.value = vlaue
  },
  { immediate: true }
)
const tableData = ref([
  {
    item1: '',
    item2: 'Emission',
    item3: '',
    item4: '20',
    item5: 'm3/',
    item6: '-',
  },
  {
    item1: '',
    item2: 'CoDout',
    item3: '',
    item4: '20',
    item5: 'kg/m3',
    item6: '-',
  },
  {
    item1: '进水量',
    item2: 'coDin',
    item3: '原始数据',
    item4: '55',
    item5: 'kg/m3',
    item6: '-',
  },
])

// 编辑模版
const showTemp = ref(false)
const openTemp = () => {
  showTemp.value = true
}
const cancelTemp = () => {
  showTemp.value = false
}
const saveTemp = (data) => {
  console.log(data)
  // showTemp.value = false
}
const form = reactive({
  name: '', //设施活动名称
  emissionSource: '', //排放源
  dataType: 1, //数据类型
  templates: 5, //数据单位
  dataOrigin: '', //数据来源
  dataDesc: '', //数据说明
  factorData: '', //因子
  isCal: false, //是否计算公式
  factorDesc: '', //因子说明
})
const rules = reactive({
//   emissionSource: { required: true, message: '必填项', trigger: 'blur' },
//   dataType: { required: true, message: '必填项', trigger: 'blur' },
//   templates: { required: true, message: '必填项', trigger: 'blur' },
})

/**设施活动 */
const nameOptions = [
  { value: 1, title: '乘用车' },
  { value: 2, title: '面包车、皮卡车和SUV' },
  { value: 3, title: '重型车辆' },
  { value: 4, title: '组合式卡车' },
  { value: 4, title: '公共汽车' },
  { value: 4, title: '施工设备' },
  { value: 4, title: '农业设备' },
  { value: 4, title: '叉车' },
]
/**排放源 */
const emissionSourceOptions = [
  {
    value: '1',
    label: '液体生物质燃料',
    children: [
      {
        value: '5',
        label: '生物柴油(100%)',
      },
      {
        value: 4,
        label: '乙醇(100%)',
      },
    ],
  },
  {
    value: '2',
    label: '液体燃料',
    children: [
      {
        value: '6',
        label: '煤油型喷气燃料',
      },
      {
        value: '7',
        label: '剩余燃料油',
      },
      {
        value: '8',
        label: '液化石油气(LPG)',
      },
      {
        value: '9',
        label: '车用汽油',
      },
    ],
  },
  {
    value: '3',
    label: '气体燃料',
    children: [],
  },
]
const casprops = {
  expandTrigger: 'click',
}

const emissionSourceChange = (value) => {
  console.log(value)
}
/**计算公式 */
const dataTypeOptions = [
  { value: 1, title: '污水公式' },
  { value: 2, title: '碳排公式' },
]

/**数据单位 */
const templatesOptions = [
  {
    value: '1',
    label: '液体生物质燃料',
    children: [
      {
        value: 5,
        label: '生物柴油(100%)',
      },
      {
        value: 4,
        label: '乙醇(100%)',
      },
    ],
  },
  {
    value: 2,
    label: '液体燃料',
    children: [
      {
        value: 6,
        label: 'SO2',
      },
    ],
  },
  {
    value: 11,
    label: '气体燃料',
  },
]

const templates2 = ref('')
const templatesChange = (v) => {
  let node = templatesCats.value.getCheckedNodes(true)
  console.log(node)
  templates2.value = node[0].label
}

const automatic = ref(true)
</script>
<style scoped>
.c-main {
  margin-top: -26px;
}
.part-title {
  font-size: 16px;
  line-height: 22px;
  text-transform: capitalize;
  color: #191d23;
  padding: 10px 0 15px;
  display: flex;
  /* justify-content: space-between; */
}
.toggle {
  font-size: 14px;
}
.toggle span {
  color: #1f4b3f;
}
.label-right {
  position: absolute;
  right: 20px;
  top: -4px;
}
:deep().el-checkbox__label {
  color: #1f4b3f;
  font-size: 12px;
}
.c-by-hand {
  text-align: center;
  border: 1px dashed #d1d5dc;
  border-radius: 6px;
  padding: 10px 0;
  margin-bottom: 15px;
}
.c-icon {
  display: inline-block;
  text-align: center;
  font-size: 16px;
  margin-right: 10px;
  width: 20px;
  height: 20px;
  line-height: 20px;
  color: #1f4b3f;
  background: #e7f1e7;
  border-radius: 50%;
}
.edit-icon-wrap {
  display: flex;
}
.edit-icon {
  width: 20px;
  height: 20px;
  background: url('@/assets/images/edit-icon.png') no-repeat 0 0/20px 20px;
}
</style>
