<template>
  <el-dialog
    title="输入"
    v-model="showDialog"
    width="690px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div>
      <div class="c-tabs">
        <a
          :class="tabIndex == 0 ? 'active' : ''"
          href="javascript:;"
          @click="handleClick(0)"
          ><span>1</span>基础信息</a
        >
        <a
          :class="tabIndex == 1 ? 'active' : ''"
          href="javascript:;"
          @click="handleClick(1)"
          ><span>2</span>运输信息</a
        >
      </div>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <div class="minh" v-if="tabIndex == 0">
          <el-form-item label="所属工序" prop="processName">
            <el-input
              class="wp100"
              placeholder="请输入"
              v-model="form.processName"
            ></el-input>
          </el-form-item>
          <el-row>
            <el-col :span="12">
              <el-form-item label="类型" prop="type">
                <el-input
                  class="wp100"
                  prop="percent"
                  placeholder="请输入"
                  v-model="form.percent"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="名称" prop="name">
                <el-input
                  class="wp100"
                  prop="name"
                  placeholder="请输入"
                  v-model="form.name"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="数量" prop="data">
                <el-input
                  class="wp100"
                  prop="data"
                  placeholder="请输入"
                  v-model="form.data"
                ></el-input>
              </el-form-item>
            </el-col>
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
            <el-col :span="12">
              <el-form-item label="数据来源">
                <el-select
                  v-model="form.dataSource"
                  placeholder="Select"
                  style="width: 320px"
                >
                  <el-option
                    v-for="item in options"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label="数据说明">
            <el-input
              class="wp100"
              type="textarea"
              prop="percent"
              placeholder="请输入"
              v-model="form.description"
            ></el-input>
          </el-form-item>
          <el-form-item label="碳排放因子" prop="factor">
            <div class="c-add-factor" @click="openFactor">
              <el-button
                class="mr10"
                size="small"
                type="success"
                :icon="Plus"
                circle
                plain
              />添加碳排放因子
            </div>
          </el-form-item>
        </div>
        <div class="minh" v-if="tabIndex == 1">
          <el-form-item label="是否需要运输" prop="transport">
            <div class="transport-box">
              <a class="transport active" href="javascript:;">需要运输</a>
              <a class="transport" href="javascript:;">不需要运输</a>
            </div>
          </el-form-item>
          <el-form-item label="XXX运输毛重" prop="weight">
            <el-input
              class="wp100"
              placeholder="请输入"
              v-model="form.weight"
            ></el-input>
          </el-form-item>
          <div class="bg">
            <div class="part-title flex-bt">
              <div>
                <el-icon><CaretBottom /></el-icon>路段1
              </div>
              <el-icon><RefreshRight /></el-icon>
            </div>
            <el-row>
              <el-col :span="12">
                <el-form-item label="始发地 ">
                  <el-input
                    class="wp100"
                    prop="name"
                    placeholder="请输入"
                    v-model="form.name"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="目的地">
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
                <el-form-item label="距离（km）">
                  <el-input
                    class="wp100"
                    prop="data"
                    placeholder="请输入"
                    v-model="form.data"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="交通工具">
                  <el-cascader
                    style="width: 295px"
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
          </div>
          <div class="add-transport">
            <el-icon><CirclePlusFilled /></el-icon>
            新增路段
          </div>
        </div>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close(formRef)">取 消</el-button>
        <el-button
          type="primary"
          @click="nextStep(formRef)"
          v-if="tabIndex == 0"
          >下一步</el-button
        >
        <el-button type="primary" @click="confirm(formRef)" v-if="tabIndex == 1"
          >保 存</el-button
        >
      </span>
      <selectFactor
        :show="showFactor"
        @close="closeFactor"
        @confirm="factorChange"
      ></selectFactor>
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
import { Plus } from '@element-plus/icons-vue'
import selectFactor from '@/pages/examine/components/selectFactor.vue'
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
const nextStep = () => {
  tabIndex.value = 1
}
const confirm = () => {
  emits('close')
}
const showDialog = ref(false)
/**
 * form数据
 */
const options = [
  {
    value: 'Option1',
    label: 'Option1',
  },
  {
    value: 'Option2',
    label: 'Option2',
  },
  {
    value: 'Option3',
    label: 'Option3',
  },
  {
    value: 'Option4',
    label: 'Option4',
  },
  {
    value: 'Option5',
    label: 'Option5',
  },
]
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
  dataSource: '',
  description: '',
  factor: '',
  transport: '',
})
const rules = reactive({
  processName: { required: true, message: '必填项', trigger: 'blur' },
  name: { required: true, message: '必填项', trigger: 'blur' },
  percent: { required: true, message: '必填项', trigger: 'blur' },
  data: { required: true, message: '必填项', trigger: 'blur' },
  unit: { required: true, message: '必填项', trigger: 'blur' },
  factor: { required: true },
  transport: { required: true },
})

const tabIndex = ref(0)
const handleClick = (index) => {
  tabIndex.value = index
}
/**选择因子 */
const factorForm = ref(null)
const showFactor = ref(false)
const factorChange = (v) => {
  let factor_id = v.id
  let factor_value = v.name
  showFactor.value = false
}
const openFactor = (index) => {
  showFactor.value = true
}
const closeFactor = () => {
  showFactor.value = false
}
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
.c-add-factor {
  width: 100%;
  height: 65px;
  background: #f7f8f9;
  border-radius: 3px;
  border: 1px dashed #d1d5dc;
  display: flex;
  justify-content: center;
  align-items: center;
}
.transport-box {
  display: flex;
  width: 100%;
  justify-content: space-between;
}
.transport {
  display: block;
  flex: 310px 0 0;
  line-height: 35px;
  border-radius: 3px;
  border: 1px solid #d1d5dc;
  color: #d1d5dc;
  text-align: center;

  &.active {
    border: 2px solid #58b17d;
    color: #000;
  }
}
.c-tabs {
  display: flex;
  width: 100%;
  justify-content: space-between;
  padding-bottom: 22px;
  a {
    display: block;
    border-bottom: 2px solid #fcfcfd;
    color: #d1d5dc;
    text-align: center;
    flex: 50% 0 0;
    padding-bottom: 10px;
    span {
      display: inline-block;
      margin-right: 10px;
      border-radius: 50%;
      width: 21px;
      line-height: 21px;
      background: #efefef;
      color: #949494;
    }
    &.active {
      border-bottom: 2px solid #58b17d;
      color: #000;
      span {
        background: #e7f1e7;
        color: #474a4f;
      }
    }
  }
}
.minh {
  min-height: 400px;
}
.bg {
  padding: 20px;
  background: #f2f8f1;
  border-radius: 3px;
}
.add-transport {
  padding-top: 20px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  color: #58b17d;
  line-height: 30px;
  font-size: 14px;
  .el-icon {
    margin-right: 5px;
  }
}
</style>
