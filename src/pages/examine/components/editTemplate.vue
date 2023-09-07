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
          <div class="part-title">模板选择</div>
          <el-row>
            <el-col :span="24">
              <el-form-item label="模板名称" prop="dataType">
                <el-input v-model="form.name"> </el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="模板分类" prop="dataType">
                <el-cascader
                  class="w280"
                  v-model="form.cats"
                  :options="catsOptions"
                  :props="casprops"
                  @change="catsChange"
                  placeholder=""
                  :show-all-levels="false"
                  ref="templatesCats"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="part-title">数据项配置</div>
          <el-row>
            <el-col :span="24">
              <el-table class="mb20" :data="dataItems" style="width: 100%">
                <el-table-column
                  width="100"
                  prop="item1"
                  :show-overflow-tooltip="true"
                  label="数据项中文名"
                />
                <el-table-column
                  width="100"
                  prop="item2"
                  :show-overflow-tooltip="true"
                  label="数据项英文名"
                />
                <el-table-column
                  prop="item3"
                  :show-overflow-tooltip="true"
                  width="100"
                  label="数据类型"
                />
                <el-table-column
                  prop="item4"
                  :show-overflow-tooltip="true"
                  label="缺省值"
                  width="80"
                /><el-table-column
                  prop="item5"
                  :show-overflow-tooltip="true"
                  label="数据单位"
                  width="100"
                />
                <el-table-column
                  width="100"
                  prop="item5"
                  :show-overflow-tooltip="true"
                  label="碳排因子"
                >
                  <template #default="scope">
                    <div class="flex-l" @click="openYinzi(scope.$index)">
                      {{ scope.row.item5 }}
                      <div class="edit-icon"></div>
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
    v-model="showYinzi"
    width="300px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="closeYinzi"
  >
    <el-cascader
      v-model="form.yinzi"
      :options="catsOptions"
      :props="casprops"
      @change="yinziChange"
      placeholder=""
      :show-all-levels="false"
      ref="yinzi"
    />
  </el-dialog>
</template>
<script setup>
import { defineProps, defineEmits, watch, ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
const props = defineProps({
  show: {
    type: Boolean,
  },
})
const emits = defineEmits(['close', 'confirm'])
const close = () => {
  emits('close')
}
const confirm = () => {
  emits('close')
}
let templatesCats = ref(null)
const casprops = {
  expandTrigger: 'click',
}
const showDialog = ref(false)
watch(
  () => props.show,
  (vlaue) => {
    showDialog.value = vlaue
  },
  { immediate: true }
)

const form = ref({
  name: '',
  cats: '',
  dataType: '',
  yinzi: '',
})
const yinzi = ref(null)
const rules = reactive({})

/**模版分类 */
const catsOptions = [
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
const catsChange = (v) => {
  let node = templatesCats.value.getCheckedNodes(true)
  console.log(node)
  templates2.value = node[0].label
}
const showYinzi = ref(false)
const yinzi2 = ref('')
const yinziChange = (v) => {
  let node = yinzi.value.getCheckedNodes(true)
  console.log(node)
  yinzi2.value = node[0].label
  showYinzi.value = false
}
const openYinzi = (index) => {
  showYinzi.value = true
}
const closeYinzi = () => {
  showYinzi.value = false
}
/**计算公式 */
const dataTypeOptions = [
  { value: 1, title: '污水公式' },
  { value: 2, title: '碳排公式' },
]

/**数据项 */
const dataItems = ref([
  {
    item1: '',
    item2: 'Emission',
    item3: '',
    item4: '20',
    item5: 'm3/',
    item6: '',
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
const addDataItem = () => {
  dataItems.value.push({
    item1: '进水量',
    item2: 'coDin',
    item3: '原始数据',
    item4: '55',
    item5: 'kg/m3',
    item6: '-',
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
      dataItems[index].splice(index, 1)
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '删除已取消',
      })
    })
}
const openEdit = (index) => {}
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
