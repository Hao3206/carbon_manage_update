<template>
  <el-dialog
    title="模版编辑"
    v-model="showDialog"
    width="700px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close(formRef)"
  >
    <div class="c-main" v-loading="loading">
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
                <el-select v-model="form.activity_scope">
                  <el-option value="范围1"></el-option>
                  <el-option value="范围2"></el-option>
                  <el-option value="范围3"></el-option>
                </el-select>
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
                        v-model="scope.row.dataitem_name"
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
                        v-model="scope.row.dataitem_name_eng"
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
                        v-model="scope.row.data_type"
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
                        v-model="scope.row.default_value"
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
                    <div class="flex-mid" @click="openUnit(scope.$index)">
                      {{ scope.row.unit }}<el-icon><ArrowRight /></el-icon>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column
                  width="100"
                  prop="factor_value"
                  :show-overflow-tooltip="true"
                  label="碳排因子"
                >
                  <template #default="scope">
                    <div class="flex-mid" @click="openFactor(scope.$index)">
                      {{ scope.row.factor_name
                      }}<el-icon><ArrowRight /></el-icon>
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
                    <el-icon
                      class="mr10"
                      v-if="!scope.row.editable"
                      @click="editDataItem(scope.$index)"
                    >
                      <Edit />
                    </el-icon>
                    <el-icon
                      title="保存"
                      class="mr10"
                      v-else
                      @click="saveDataItem(scope.$index)"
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
                  v-model="form.formula_id"
                  placeholder="请选择计算公式"
                  @change="changeFormula"
                >
                  <el-option
                    v-for="item in formulaOptions"
                    :key="item.formula_id"
                    :label="item.formula_name"
                    :value="item.formula_id"
                  >
                    <span style="float: left">{{ item.formula_name }}</span>
                    <span style="float: right">
                      <el-icon
                        @click="openEditFormula(item.formula_id)"
                        class="mr10"
                        ><EditPen
                      /></el-icon>
                      <el-icon @click="delFormula(item.formula_id)"
                        ><Delete
                      /></el-icon>
                    </span>
                  </el-option>
                </el-select>
                <el-link type="primary" @click="openEditFormula(null)"
                  >新增公式</el-link
                >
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
    <el-dialog :visible.sync="showDialog1" title="公式配置" width="600px">
      <el-select
        v-model="selectedFormulaId"
        placeholder="请选择或新增公式"
        @change="onFormulaChange"
      >
        <el-option
          v-for="item in formulaOptions"
          :key="item.formula_id"
          :label="item.formula_name"
          :value="item.formula_id"
        >
        </el-option>
      </el-select>

      <!-- 表单区域 -->
      <el-form
        v-if="selectedFormulaId && selectedFormulaId !== 'new'"
        :model="currentFormula"
      >
        <!-- 公式编辑表单项，根据需要自定义 -->
      </el-form>
      <el-form v-else>
        <!-- 新增公式的表单项，根据需要自定义 -->
      </el-form>

      <span slot="footer" class="dialog-footer">
        <el-button @click="showDialog = false">取消</el-button>
        <el-button type="primary" @click="saveFormula">保存</el-button>
      </span>
    </el-dialog>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close(formRef)">关 闭</el-button>
        <el-button type="primary" @click="confirm(formRef)">确 定</el-button>
      </span>
    </template>
  </el-dialog>
  <selectFactor
    :show="showFactor"
    @close="closeFactor"
    @confirm="factorChange"
  ></selectFactor>
  <!-- <el-dialog
    title="碳排因子"
    v-model="showFactor"
    width="300px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="closeFactor"
  >
    <el-cascader
      v-model="factorV"
      :options="factorOptions"
      :props="{
        value: 'factorId',
      }"
      @change="factorChange"
      placeholder=""
      :show-all-levels="false"
      ref="factorForm"
    />
  </el-dialog> -->
  <el-dialog
    title="数据单位"
    v-model="showUnit"
    width="300px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="closeUnit"
  >
    <el-cascader
      v-model="unitV"
      :options="unitsOptions"
      :props="casprops"
      @change="unitChange"
      placeholder=""
      :show-all-levels="false"
      ref="unitForm"
    />
  </el-dialog>
  <editFormulaVue
    :show="showFormula"
    :fid="editFormulaId"
    @close="closeEditFormula"
    @confirm="confirmFormula"
  ></editFormulaVue>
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
import selectFactor from './selectFactor.vue'
import editFormulaVue from './editFormula.vue'

const props = defineProps({
  show: {
    type: Boolean,
  },
  tid: {
    type: [String, Number],
  },
  if_copy: {
    type: [String, Number, Boolean],
  },
})
const showDialog1 = ref(true)
const selectedFormulaId = ref(null)
const currentFormula = ref({})

const { proxy } = getCurrentInstance()
const emits = defineEmits(['close', 'confirm'])
const loading = ref(false)
const casprops = {
  expandTrigger: 'click',
  value: 'label',
}
const showDialog = ref(false)
// 初始化数据
const dataItems = ref([])
const curFormula = ref({})

const form = ref({
  activity_template_name: '',
  activity_category: '',
  activity_scope: '',
  emission_source: '',
  formula_id: '',
})
const rules = reactive({
  activity_template_name: {
    required: true,
    message: '必填项',
    trigger: 'blur',
  },
  formula_id: { required: true, message: '必填项', trigger: 'blur' },
  activity_scope: { required: true, message: '必填项', trigger: 'blur' },
  activity_category: { required: true, message: '必填项', trigger: 'blur' },
  emission_source: { required: true, message: '必填项', trigger: 'blur' },
})
const factorV = ref('')
const unitV = ref('')

const formulaOptions = ref([])
const getFormulaOptions = async () => {
  let res = await proxy.api.examine.getFormulas()
  if (res.code == 200) {
    formulaOptions.value = res.data
  }
}
const showFormula = ref(false)
const editFormulaId = ref(null)
const openEditFormula = (id) => {
  showFormula.value = true
  editFormulaId.value = id
}
const closeEditFormula = () => {
  showFormula.value = false
  editFormulaId.value = null
}

const confirmFormula = async () => {
  getFormulaOptions()
  closeEditFormula()
}
const confirmDelFormula = async (id) => {
  let res = await proxy.api.examine.delFormula(id)
  if (res.code == 200) {
    getFormulaOptions()
    ElMessage.success('删除成功')
    form.value.formula_id = ''
  } else {
    ElMessage.error(res.message)
  }
}
const delFormula = async (id) => {
  ElMessageBox.confirm('确认删除吗？', 'Warning', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      confirmDelFormula(id)
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '删除已取消',
      })
    })
}
// 单位
const unitsOptions = ref([])
const getUnits = async () => {
  let res = await proxy.api.examine.getUnits()
  if (res.code == 200) {
    unitsOptions.value = res.data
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

// 获取编辑模版数据
const actTemplateData = ref({})
const getActTemplate = async () => {
  loading.value = true
  let res = await proxy.api.examine.getOneActTemp(props.tid)
  loading.value = false
  if (res.code == 200) {
    actTemplateData.value = res.data
    form.value = {
      activity_template_name: res.data.activity_template_name,
      activity_category: res.data.activity_category,
      activity_scope: res.data.activity_scope,
      emission_source: res.data.emission_source,
      formula_id: res.data.formula_id,
    }
    changeFormula(res.data.formula_id)
    res.data.data_items.forEach((it) => {
      it.editable = false
    })
    dataItems.value = res.data.data_items
  }
}
const resetForm = () => {
  form.value = {
    activity_template_name: '',
    activity_category: '',
    activity_scope: '',
    emission_source: '',
    formula_id: '',
  }
  dataItems.value = []
  curFormula.value = {}
}
watch(
  () => props.show,
  (vlaue) => {
    showDialog.value = vlaue
    if (showDialog.value) {
      getFactors()
      getFormulaOptions()
      getUnits()
      resetForm()
      if (props.tid) {
        getActTemplate()
      }
    }
  },
  { immediate: true }
)

const factorForm = ref(null)
const showFactor = ref(false)
const curFactorIndex = ref(0)
const factorChange = (v) => {
  // let node = factorForm.value.getCheckedNodes(true)
  // let curLabel = node[0].label
  // console.log(node)
  // dataItems.value[curFactorIndex.value].factor_value = curLabel
  // showFactor.value = false
  // dataItems.value[curFactorIndex.value].factor_id =
  //   factorV.value[factorV.value.length - 1]
  // console.log(v.id)
  // console.log(v.name)
  // //console.log(curFactorIndex.value)
  // console.log(dataItems.value[curFactorIndex.value].factor_value)
  dataItems.value[curFactorIndex.value].factor_id = v.id
  dataItems.value[curFactorIndex.value].factor_name = v.name
  showFactor.value = false
}
const openFactor = (index) => {
  curFactorIndex.value = index
  showFactor.value = true
  dataItems.value[index].editable = true
}
const closeFactor = () => {
  showFactor.value = false
}
// 因子

const unitForm = ref(null)
const showUnit = ref(false)
const curUnitIndex = ref(0)
const unitChange = (v) => {
  let node = unitForm.value.getCheckedNodes(true)
  let curLabel = node[0].label
  dataItems.value[curUnitIndex.value].unit = curLabel
  showUnit.value = false
  // dataItems.value[curFactorIndex.value].unit_id = unitV.value[unitV.value.length - 1]
}
const openUnit = (index) => {
  curUnitIndex.value = index
  dataItems.value[index].editable = true
  showUnit.value = true
}
const closeUnit = () => {
  showUnit.value = false
}
/**计算公式 */
const changeFormula = (v) => {
  formulaOptions.value.forEach((it) => {
    if (it.formula_id == v) {
      curFormula.value = it
      return
    }
  })
}

/**数据项操作 */
const addDataItem = () => {
  let data = {
    dataitem_name: '',
    dataitem_name_eng: '',
    data_type: '基础数据',
    default_value: '1',
    unit: '缺省',
    factor_id: '1',
    factor_value: '缺省',
    editable: true,
  }
  if (props.tid) {
    data.activity_template_id = props.tid
  }
  dataItems.value.push(data)
}
const deleteItem = async (dataitem_id) => {
  let res = await proxy.api.examine.deleteTempDataItem(dataitem_id)
  if ((res.data = 200)) {
    ElMessage({
      type: 'success',
      message: '删除成功',
    })
  } else {
    ElMessage({
      type: 'warning',
      message: res.message,
    })
  }
}
const deleteData = (index) => {
  // 删除
  ElMessageBox.confirm('确认删除吗？', 'Warning', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      // 在数据库的删除，不在的直接删除
      if (dataItems.value[index].dataitem_id) {
        deleteItem(dataItems.value[index].dataitem_id)
      } else {
        ElMessage({
          type: 'success',
          message: '删除成功',
        })
        dataItems.value.splice(index, 1)
      }
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '删除已取消',
      })
    })
}
const saveDataItem = async (index) => {
  let through = true
  for (let p in dataItems.value[index]) {
    if (dataItems.value[index][p] == '') {
      console.log(dataItems.value[index])
      console.log(p)
      console.log(dataItems.value[index][p])
      through = false
      break
    }
  }
  if (!through) {
    ElMessage({
      type: 'warning',
      message: '有必填项未填写',
    })
    return
  }
  // 编辑的时候，逐条保存
  if (props.tid) {
    if (dataItems.value[index].dataitem_id) {
      let res = await proxy.api.examine.editTempDataItem(
        dataItems.value[index].dataitem_id,
        dataItems.value[index]
      )
      if (res.code == 200) {
        ElMessage({
          type: 'success',
          message: '修改数据项成功',
        })
        dataItems.value[index].editable = false
      } else {
        ElMessage({
          type: 'warning',
          message: res.message,
        })
      }
    } else {
      let res = await proxy.api.examine.addTempDataItem(dataItems.value[index])
      if (res.code == 200) {
        ElMessage({
          type: 'success',
          message: '新增数据项成功',
        })
        dataItems.value[index].editable = false
      } else {
        ElMessage({
          type: 'warning',
          message: res.message,
        })
      }
    }
  } else {
    dataItems.value[index].editable = false
  }
}
const editDataItem = async (index) => {
  dataItems.value[index].editable = true
}

const addDataItemsBatch = async (activity_template_id) => {
  let res = await proxy.api.examine.addDataItemsBatch({
    activity_template_id,
    data_items: dataItems.value,
  })
  if (res.code == 200) {
    ElMessage({
      type: 'success',
      message: '保存数据项成功',
    })
  }
}
const saveTemplate = async (data) => {
  if (!props.tid || props.if_copy) {
    let res = await proxy.api.examine.createActTemp(data)
    if (res.code == 200) {
      ElMessage({
        type: 'success',
        message: '新增模板成功',
      })
      addDataItemsBatch(res.data.activity_id)
    } else {
      ElMessage({
        type: 'warning',
        message: res.message,
      })
    }
  } else {
    let res = await proxy.api.examine.editActTemp(props.tid, data)
    if (res.code == 200) {
      ElMessage({
        type: 'success',
        message: '编辑模板成功',
      })
      emits('confirm', { ...data, template_id: props.tid })
    } else {
      ElMessage({
        type: 'warning',
        message: res.message,
      })
    }
  }
}
const formRef = ref(null)
const confirm = async (formRef) => {
  await formRef.validate((valid, fields) => {
    if (valid) {
      let data = { ...form.value }
      saveTemplate(data)
      emits('close')
    } else {
      console.log('error submit!', fields)
    }
  })
}
const close = (formRef) => {
  formRef.resetFields()
  emits('close')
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
