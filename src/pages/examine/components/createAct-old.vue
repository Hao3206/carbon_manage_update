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
          <div class="part-title">排放源配置</div>
          <el-row>
            <el-col :span="12">
              <el-form-item label="设施/活动名称">
                <el-select
                  class="w280"
                  v-model="form.name"
                  placeholder="请选择设施/活动名称"
                >
                  <el-option
                    v-for="item in nameOptions"
                    :key="item.value"
                    :label="item.title"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="排放源" prop="emissionSource">
                <el-cascader
                  class="w280"
                  v-model="form.emissionSource"
                  :options="emissionSourceOptions"
                  :props="casprops"
                  @change="emissionSourceChange"
                  placeholder="请选择排放源"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div fill>
          <div class="part-title">数据配置</div>
          <el-row>
            <el-col :span="12">
              <el-form-item label="数据类型" prop="dataType">
                <el-select
                  class="w280"
                  v-model="form.dataType"
                  placeholder="请选择数据类型"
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
              <el-form-item label="数据单位" prop="dataUnit">
                <el-cascader
                  class="w280"
                  v-model="form.dataUnit"
                  :options="dataUnitOptions"
                  :props="casprops"
                  @change="dataUnitChange"
                  placeholder=""
                  :show-all-levels="false"
                  ref="dataUnitCas"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="数据来源">
                <el-input
                  v-model="form.dataOrigin"
                  placeholder="请输入"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="数据说明">
                <el-input
                  type="textarea"
                  v-model="form.dataDesc"
                  placeholder="请输入"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div fill>
          <div class="part-title">
            <div>碳排因子配置</div>
            <div class="toggle" v-if="automatic" @click="automatic = false">
              切选 <span>选择数据来源</span>
            </div>
            <div class="toggle" v-else @click="automatic = true">
              找不到对应过程？<span>手动输入</span> 碳排放因子
            </div>
          </div>
          <el-row v-if="automatic">
            <el-col :span="12" class="relative">
              <div class="label-right">
                <el-checkbox class="round" disabled v-model="form.isCal"
                  >公式计算</el-checkbox
                >
              </div>
              <el-form-item label="碳排因子">
                <el-input
                  v-model="form.factorData"
                  placeholder="请输入"
                  class="mr20"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="单位">
                <el-select
                  class="w150"
                  v-model="form.unit"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in unitOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
                <el-input
                  class="w150 ml20"
                  disabled
                  v-model="dataUnit2"
                  placeholder="选择单位"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row v-else>
            <el-col :span="24" >
              <div class="c-by-hand"><span class="c-icon">+</span>添加碳排放因子</div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="碳排因子说明">
                <el-input
                  type="textarea"
                  v-model="form.factorDesc"
                  placeholder="请输入"
                ></el-input>
              </el-form-item>
            </el-col>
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
</template>
<script setup>
import { defineProps, defineEmits, watch, ref, reactive } from 'vue'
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
let dataUnitCas = ref(null)
const confirm = async (formRef) => {
  // .await formEl
  await formRef.validate((valid, fields) => {
    if (valid) {
      console.log('submit!')
      emits('confirm',form)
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
const form = reactive({
  name: '', //设施活动名称
  emissionSource: '', //排放源
  dataType: 1, //数据类型
  unit: 1, //单位
  dataUnit: 5, //数据单位
  dataOrigin: '', //数据来源
  dataDesc: '', //数据说明
  factorData: '', //因子
  isCal: false, //是否计算公式
  factorDesc: '', //因子说明
})
const rules = reactive({
  emissionSource: { required: true, message: '必填项', trigger: 'blur' },
  dataType: { required: true, message: '必填项', trigger: 'blur' },
  dataUnit: { required: true, message: '必填项', trigger: 'blur' },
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
/**数据类型 */
const dataTypeOptions = [
  { value: 1, title: '原始数据' },
  { value: 2, title: '碳排数据' },
]
const unitOptions = [
  {
    value: 1,
    label: 'kgCO₂e',
  },
  { value: 2, label: 'gCO₂e' },
]
/**数据单位 */
const dataUnitOptions = [
  {
    value: '1',
    label: '常用数据单位',
    children: [
      {
        value: 5,
        label: 'Pices',
      },
      {
        value: 4,
        label: 't',
      },
      {
        value: 9,
        label: 'kg',
      },
    ],
  },
  {
    value: 2,
    label: '能量单位',
    children: [
      {
        value: 6,
        label: 'MJ',
      },
      {
        value: 7,
        label: 'J',
      },
      {
        value: 8,
        label: 'GJ',
      },
    ],
  },
]

const dataUnit2 = ref('')
const dataUnitChange = (v) => {
  let node = dataUnitCas.value.getCheckedNodes(true)
  console.log(node)
  dataUnit2.value = node[0].label
}

const automatic = ref(true)
</script>
<style scoped>
.c-main{
  margin-top: -26px;
}
.part-title {
  font-size: 16px;
  line-height: 22px;
  text-transform: capitalize;
  color: #191d23;
  padding: 10px 0 15px;
  display: flex;
  justify-content: space-between;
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
.c-by-hand{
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
</style>
