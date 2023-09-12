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
            模板选择<span
              @click="openTemp"
              class="edit-icon-wrap ml20 color-999 f14"
              ><div class="edit-icon"></div>
              编辑模版</span
            >
          </div>
          <el-row>
            <el-col :span="24">
              <el-form-item label="模板选择" prop="template">
                <el-cascader
                  class="w280"
                  v-model="form.template"
                  :options="templatesOptions"
                  :props="casprops"
                  @change="templatesChange"
                  placeholder=""
                  :show-all-levels="true"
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
              <el-table class="mb20" :data="dataItems" style="width: 100%">
                <el-table-column
                  prop="dataitem_name"
                  :show-overflow-tooltip="true"
                  label="数据项中文名"
                />
                <el-table-column
                  prop="dataitem_name_eng"
                  :show-overflow-tooltip="true"
                  label="数据项英文名"
                />
                <el-table-column
                  prop="data_type"
                  :show-overflow-tooltip="true"
                  label="数据类型"
                />
                <el-table-column
                  prop="default_value"
                  :show-overflow-tooltip="true"
                  label="数值"
                >
                  <template #default="scope">
                    <el-input v-model="scope.row.default_value" clearable></el-input>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="unit"
                  :show-overflow-tooltip="true"
                  label="数据单位"
                />
                <el-table-column
                  prop="factor_value"
                  :show-overflow-tooltip="true"
                  label="碳排因子系数"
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
                <el-input readonly class="w280" v-model="form.formula_name">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公式预览" prop="dataType">
                <el-input readonly class="w280" v-model="form.formula_content">
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="计算过程预览" prop="dataType">
                <el-input readonly v-model="form.calculation_preview">
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="碳排结果" prop="dataType">
                <el-input readonly v-model="form.carbon_emission">
                </el-input> </el-form-item
            ></el-col>
          </el-row>
        </div>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="calculatePreview()">计算预览</el-button>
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
import {
  defineProps,
  defineEmits,
  watch,
  ref,
  reactive,
  getCurrentInstance,
} from 'vue'
import editTemplate from './editTemplate.vue'
const { proxy } = getCurrentInstance()
const props = defineProps({
  show: {
    type: Boolean,
  },
  reportId: {
    type: [String, Number],
  },
  editType: {
    type: String,
  },
})
const showDialog = ref(false)
const emits = defineEmits(['close', 'confirm'])
let formRef = ref(null)
let templatesCats = ref(null)

/**模板数据 */
const templatesOptions = ref([])
// const templates2 = ref('')
let templateId = ref('')
const dataItems = ref([])
const templatesChange = async (v) => {
  // let node = templatesCats.value.getCheckedNodes(true)
  // templates2.value = node[0].label
  let id = v[v.length - 1]
  templateId.value = id
  let res = await proxy.api.examine.getActivityDataItems(id)
  if (res.code == 200) {
    console.log(res)
    dataItems.value = res.data ? res.data : []
  }
}
const automatic = ref(true)
const getTemplateAct = async () => {
  let res = await proxy.api.examine.getTemplateAct()
  if (res.code == 200) {
    templatesOptions.value = res.data ? res.data : []
  }
}
watch(
  () => props.show,
  (value) => {
    showDialog.value = value
    if (value) {
      getTemplateAct()
    }
  },
  { immediate: true }
)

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
  template: '', //模板
  is_template: false,
  formula_name: '', //公式名称
  formula_content: '', //计算公式
  calculation_preview: '', //计算过程预览
  carbon_emission: '', //计算结果碳排
})
const rules = reactive({
  //   emissionSource: { required: true, message: '必填项', trigger: 'blur' },
  //   dataType: { required: true, message: '必填项', trigger: 'blur' },
  template: { required: true, message: '必填项', trigger: 'blur' },
})

// /**设施活动 */
// const nameOptions = [
//   { value: 1, title: '乘用车' },
//   { value: 2, title: '面包车、皮卡车和SUV' },
//   { value: 3, title: '重型车辆' },
//   { value: 4, title: '组合式卡车' },
//   { value: 4, title: '公共汽车' },
//   { value: 4, title: '施工设备' },
//   { value: 4, title: '农业设备' },
//   { value: 4, title: '叉车' },
// ]
// /**排放源 */
// const emissionSourceOptions = [
//   {
//     value: '1',
//     label: '液体生物质燃料',
//     children: [
//       {
//         value: '5',
//         label: '生物柴油(100%)',
//       },
//       {
//         value: 4,
//         label: '乙醇(100%)',
//       },
//     ],
//   },
//   {
//     value: '2',
//     label: '液体燃料',
//     children: [
//       {
//         value: '6',
//         label: '煤油型喷气燃料',
//       },
//       {
//         value: '7',
//         label: '剩余燃料油',
//       },
//       {
//         value: '8',
//         label: '液化石油气(LPG)',
//       },
//       {
//         value: '9',
//         label: '车用汽油',
//       },
//     ],
//   },
//   {
//     value: '3',
//     label: '气体燃料',
//     children: [],
//   },
// ]
// const emissionSourceChange = (value) => {
//   console.log(value)
// }
const calculatePreview = async () => {}
const close = () => {
  emits('close')
}
const confirm = async (formRef) => {
  await formRef.validate((valid, fields) => {
    if (valid) {
      console.log('submit!')
      emits('confirm', {...form, template: templateId.value})
    } else {
      console.log('error submit!', fields)
    }
  })
  // emits('close')
}

const casprops = {
  expandTrigger: 'click',
  value: 'value',
  label: 'label',
}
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
