<template>
  <el-dialog
    title="设施/活动配置"
    v-model="showDialog"
    width="690px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close(formRef)"
  >
    <div class="c-main">
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-row>
          <el-col :span="24">
            <el-form-item label="活动名称" prop="activity_name">
              <el-input class="w280" v-model="form.activity_name"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <div class="part-title">
          模版选择<el-link
            type="primary"
            @click="openCreateTemp"
            class="ml20 f14"
          >
            <el-icon><CirclePlus /></el-icon>
            新增模版</el-link
          >
        </div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="模板选择" prop="template_id">
              <el-tree-select
                v-model="form.template_id"
                :data="templatesOptions"
                node-key="value"
                @change="templatesChange"
              >
                <template #default="{node, data }">
                  {{ data.label }}
                  <el-text type="primary" v-if="node.isLeaf" @click.stop="openEditTemp(data)" class="ml20">
                    <el-icon><EditPen /> </el-icon>
                  </el-text>
                </template>
              </el-tree-select>
            </el-form-item>
          </el-col>
        </el-row>

        <div class="part-title">数据填报</div>
        <el-row>
          <el-col :span="24">
            <el-table
              class="mb20"
              :data="templateDetail.data_items"
              style="width: 100%"
            >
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
                  <el-popover
                    placement="bottom"
                    :width="310"
                    :visible="scope.row.visible"
                  >
                    <template #reference>
                      <div
                        class="select-month"
                        @click.stop="openEditDataItem(scope.$index)"
                      >
                        {{ scope.row.default_value }}
                        <el-icon><ArrowDown /></el-icon>
                      </div>
                    </template>
                    <div class="popup">
                      <ul class="c-monthes">
                        <li
                          v-for="item in scope.row.month_datas"
                          :key="item.id"
                        >
                          {{ item.label }}
                          <el-input
                            size="small"
                            class="w86"
                            v-model="item.value"
                            type="number"
                            placeholder=""
                          />
                        </li>
                      </ul>
                      <div class="flex-r pt20 pb20 pr30">
                        <el-button @click="cancelDatas" class="mr10"
                          >取消</el-button
                        >
                        <el-button
                          @click="saveDatas(scope.$index)"
                          class="c-button-blank"
                          >保存</el-button
                        >
                      </div>
                    </div>
                  </el-popover>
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
              <el-input readonly v-model="form.calculation_preview"> </el-input>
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
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="calculatePreview()">计算预览</el-button>
        <el-button @click="close(formRef)">取 消</el-button>
        <el-button type="primary" @click="confirm(formRef)">保 存</el-button>
      </span>
    </template>
  </el-dialog>
  <editTemplate
    :show="showTemp"
    @close="cancelTemp"
    @confirm="saveTemp"
    :tid="curTemplateAct.value"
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

/**模板数据 */
const templatesOptions = ref([])
const templateDetail = ref({})
let baseMonthes = [
  {
    id: 1,
    label: '一月',
    value: 0,
    checked: false,
  },
  {
    id: 2,
    label: '二月',
    value: 0,
    checked: false,
  },
  {
    id: 3,
    label: '三月',
    value: 0,
    checked: false,
  },
  {
    id: 4,
    label: '四月',
    value: 0,
    checked: false,
  },
  {
    id: 5,
    label: '五月',
    value: 0,
    checked: false,
  },
  {
    id: 6,
    label: '六月',
    value: 0,
    checked: false,
  },
  {
    id: 7,
    label: '七月',
    value: 0,
    checked: false,
  },
  {
    id: 8,
    label: '八月',
    value: 0,
    checked: false,
  },
  {
    id: 9,
    label: '九月',
    value: 0,
    checked: false,
  },
  {
    id: 10,
    label: '十月',
    value: 0,
    checked: false,
  },
  {
    id: 11,
    label: '十一月',
    value: 0,
    checked: false,
  },
  {
    id: 12,
    label: '十二月',
    value: 0,
    checked: false,
  },
]
const templatesChange = async (template_id) => {
  let res = await proxy.api.examine.getOneActTemp(template_id)
  if (res.code == 200) {
    if (
      Object.prototype.toString.call(res.data.data_items) == '[object Array]'
    ) {
      res.data.data_items.forEach((it) => {
        it.visible = false
        if (props.editType == 'create') {
          it.month_datas = JSON.parse(JSON.stringify(baseMonthes))
        }
      })
    }
    templateDetail.value = res.data ? res.data : { data_items: [] }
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
const curTemplateAct = ref({})
const openCreateTemp = () => {
  showTemp.value = true
  curTemplateAct.value = {}
}
const openEditTemp = (data) => {
  showTemp.value = true
  curTemplateAct.value = data
}
const cancelTemp = () => {
  showTemp.value = false
}
const saveTemp = (data) => {
  console.log(data)
  // showTemp.value = false
}
const form = reactive({
  activity_name: '', //设施活动名称
  template_id: '', //模板
  report_id: '',
  report_data: [],
})
const rules = reactive({
  //   emissionSource: { required: true, message: '必填项', trigger: 'blur' },
  activity_name: { required: true, message: '必填项', trigger: 'blur' },
  template_id: { required: true, message: '必填项', trigger: 'blur' },
})
// 编辑月数据
const openEditDataItem = (index) => {
  templateDetail.value.data_items[index].visible = true
}
/**取消保存数据 */
const cancelDatas = (index) => {
  templateDetail.value.data_items[index].visible = false
}
/**保存数据 */
const saveDatas = (index) => {
  let item = templateDetail.value.data_items[index]
  item.values = {}
  item.default_value = 0
  item.month_datas.forEach((it) => {
    item.default_value += it.value * 1
    item.values[it.id] = it.value
  })
  item.visible = false
  console.log(item)
}

const calculatePreview = async () => {}
const close = (formRef) => {
  formRef.resetFields()
  emits('close')
}
const confirm = async (formRef) => {
  await formRef.validate((valid, fields) => {
    if (valid) {
      form.report_data = []
      templateDetail.value.data_items.forEach((it) => {
        form.report_data.push({
          dataitem_id: it.dataitem_id,
          values: it.values,
        })
      })
      emits('confirm', form)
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
<style scoped lang="scss">
:deep().el-tree-node__expand-icon {
  font-size: 25px;
}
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
.popup {
  width: 310px;
  background: #fff;
  // box-shadow: 0px 0px 18px rgba(45, 50, 46, 0.2);
  border-radius: 3px;
  z-index: 10;
  height: 450px;
  .title {
    display: flex;
    justify-content: space-between;
    font-weight: 600;
    font-size: 20px;
    text-align: center;
    color: #191d23;
    line-height: 60px;
    padding: 10px 30px 0 15px;
    .el-icon {
      width: 34px;
      height: 34px;
      border: 1px solid #fff;
      border-radius: 5px;
      color: #474a4f;
      margin-top: 10px;
      &:hover {
        border: 1px solid #e3e6eb;
      }
    }
  }
  .c-monthes {
    padding-top: 20px;
    height: 380px;
    overflow: auto;
    li {
      display: flex;
      justify-content: space-between;
      padding: 10px 30px 10px 18px;
      &:hover {
        background: #c2ddcb;
      }
    }
    .w86 {
      width: 86px;
    }
  }
}
.select-month {
  display: flex;
  justify-content: space-between;
  align-items: center;
  .el-icon {
    color: #808080;
  }
}
</style>
