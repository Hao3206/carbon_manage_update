<template>
  <el-dialog
    title="模版编辑"
    v-model="showDialog"
    width="700px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div class="c-main">
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <div>
          <el-row>
            <el-col :span="12">
              <el-form-item label="模板名称" prop="activity_template_name">
                <el-input
                  class="w280"
                  v-model="form.activity_template_name"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="活动类别" prop="activity_category">
                <el-input
                  class="w280"
                  v-model="form.activity_category"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="活动所属范围" prop="activity_scope">
                <el-input class="w280" v-model="form.activity_scope"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="排放源" prop="emission_source">
                <el-input
                  class="w280"
                  v-model="form.emission_source"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="part-title">数据项配置</div>
          <el-row>
            <el-col :span="24">
              <el-table class="mb20" :data="dataItems" style="width: 100%">
                <el-table-column width="100" label="数据项中文名">
                  <template #default="scope">
                    <div v-if="scope.row.editable">
                      <el-input
                        placeholder="数据项中文名"
                        v-model="dataItemForm.dataitem_name"
                      ></el-input>
                    </div>
                    <div v-else>
                      {{ scope.row.dataitem_name }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column
                  width="100"
                  :show-overflow-tooltip="true"
                  label="数据项英文名"
                >
                  <template #default="scope">
                    <div v-if="scope.row.editable">
                      <el-input
                        placeholder="数据项英文名"
                        v-model="dataItemForm.dataitem_name_eng"
                      ></el-input>
                    </div>
                    <div v-else>
                      {{ scope.row.dataitem_name_eng }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="data_type"
                  :show-overflow-tooltip="true"
                  width="100"
                  label="数据类型"
                >
                  <template #default="scope">
                    <div v-if="scope.row.editable">
                      <el-input
                        placeholder="数据类型"
                        v-model="dataItemForm.data_type"
                      ></el-input>
                    </div>
                    <div v-else>
                      {{ scope.row.data_type }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column
                  :show-overflow-tooltip="true"
                  label="缺省值"
                  width="80"
                >
                  <template #default="scope">
                    <div v-if="scope.row.editable">
                      <el-input
                        placeholder="缺省值"
                        v-model="dataItemForm.default_value"
                      ></el-input>
                    </div>
                    <div v-else>
                      {{ scope.row.default_value }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="unit"
                  :show-overflow-tooltip="true"
                  label="数据单位"
                  width="100"
                >
                  <template #default="scope">
                    <div class="flex-mid">
                      {{ scope.row.unit }}<el-icon><ArrowRight /></el-icon>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column
                  width="100"
                  prop="factor_id"
                  :show-overflow-tooltip="true"
                  label="碳排因子"
                >
                  <template #default="scope">
                    <div class="flex-mid">
                      {{ scope.row.factor_id }}<el-icon><ArrowRight /></el-icon>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column prop="" :show-overflow-tooltip="true" label="">
                  <template #header>
                    <div class="add-data">
                      操作
                      <el-text type="primary" @click="addDataItem">
                        <el-icon class="f16 color-blue"><CirclePlus /></el-icon>
                      </el-text>
                    </div>
                  </template>
                  <template #default="scope">
                    <el-icon class="mr10"
                      v-if="!scope.row.editable"
                      @click="editDataItem(scope.$index)"
                    >
                      <Edit />
                    </el-icon>
                    <el-icon title="保存" class="mr10" v-else @click="saveDataItem(scope.$index)"
                      ><Select
                    /></el-icon>
                    <el-icon @click="deleteData(scope.$index)"
                      ><Delete
                    /></el-icon>
                  </template>
                </el-table-column>
              </el-table>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="part-title">公式配置</div>
          <el-row>
            <el-col :span="12">
              <el-form-item label="计算公式" prop="formula">
                <el-select
                  class="w280"
                  v-model="form.formula"
                  placeholder="请选择计算公式"
                  @change="changeFormula"
                >
                  <el-option
                    v-for="item in formulaOptions"
                    :key="item.formula_id"
                    :label="item.formula_name"
                    :value="item"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="公式预览">
                <el-input
                  class="w280"
                  readonly
                  v-model="curFormula.formula_content"
                >
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </div>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">关 闭</el-button>
        <el-button type="primary" @click="confirm()">确 定</el-button>
      </span>
    </template>
  </el-dialog>
  <el-dialog
    title="碳排因子"
    v-model="showFactor"
    width="300px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="closeFactor"
  >
    <el-cascader
      v-model="form.yinzi"
      :options="factorOptions"
      :props="casprops"
      @change="factorChange"
      placeholder=""
      :show-all-levels="false"
      ref="factorForm"
    />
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
import { ElMessage, ElMessageBox } from 'element-plus'
const props = defineProps({
  show: {
    type: Boolean,
  },
  tid: {
    type: [String, Number],
  },
})
const { proxy } = getCurrentInstance()
const emits = defineEmits(['close', 'confirm'])
const close = () => {
  emits('close')
}
const confirm = () => {
  let data = { ...form.value, formula_id: form.value.formula.formula_id }
  emits('close')
}
let templatesCats = ref(null)
const casprops = {
  expandTrigger: 'click',
}
const showDialog = ref(false)
// 初始化数据
const formulaOptions = ref([])
const getFormulaOptions = async () => {
  let res = await proxy.api.examine.getFormulas()
  if (res.code == 200) {
    formulaOptions.value = res.data
  }
}
// 碳排因子
const factorOptions = ref({})
const getFactors = async () => {
  let res = await proxy.api.examine.getFactors()
  if (res.code == 200) {
    factorOptions.value = res.data
  }
}

watch(
  () => props.show,
  (vlaue) => {
    showDialog.value = vlaue
    if (showDialog.value) {
      getFactors()
      getFormulaOptions()
    }
  },
  { immediate: true }
)

const form = ref({
  activity_template_name: '',
  activity_category: '',
  activity_scope: '',
  emission_source: '',
  formula: '',
})
const rules = reactive({
  activity_template_name: {
    required: true,
    message: '必填项',
    trigger: 'blur',
  },
  formula: { required: true, message: '必填项', trigger: 'blur' },
  activity_scope: { required: true, message: '必填项', trigger: 'blur' },
  activity_category: { required: true, message: '必填项', trigger: 'blur' },
  emission_source: { required: true, message: '必填项', trigger: 'blur' },
})

const factorForm = ref(null)
const showFactor = ref(false)
const curFactor = ref('')
const factorChange = (v) => {
  let node = factorForm.value.getCheckedNodes(true)
  console.log(node)
  curFactor.value = node[0].label
  showFactor.value = false
}
const openFactor = (index) => {
  showFactor.value = true
}
const closeFactor = () => {
  showFactor.value = false
}
/**计算公式 */
const curFormula = ref({})
const changeFormula = (v) => {
  curFormula.value = v
}

/**数据项操作 */
const dataItems = ref([])
const dataItemForm = ref({
  activity_template_id: '',
  dataitem_name: '',
  dataitem_name_eng: '',
  data_type: '',
  default_value: '',
  unit: '',
  factor_id: '',
})
const addDataItem = () => {
  dataItems.value.push({
    activity_template_id: '',
    dataitem_name: '',
    dataitem_name_eng: '',
    data_type: '',
    default_value: '',
    unit: '请选择',
    factor_id: '请选择',
    editable: true,
  })
}
const deleteData = (index) => {
  // 删除
  ElMessageBox.confirm('确认删除吗？', 'Warning', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      ElMessage({
        type: 'success',
        message: '删除成功',
      })
      dataItems.splice(index, 1)
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '删除已取消',
      })
    })
}
const saveDataItem = async () => {}
const editDataItem = async () => {}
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
.edit-icon-wrap {
  display: flex;
}
.edit-icon {
  width: 20px;
  height: 20px;
  background: url('@/assets/images/edit-icon.png') no-repeat 0 0/20px 20px;
}
.add-data {
  display: flex;
  align-items: center;
  justify-content: space-around;
}
:deep().el-popper.is-pure {
  z-index: 99999 !important;
}
</style>
