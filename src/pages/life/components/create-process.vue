import { Plus } from '@element-plus/icons-vue'; import { ElMessage } from
'element-plus';
<template>
  <el-dialog
    title="工序"
    v-model="showDialog"
    width="690px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="工序名称" prop="name">
          <el-input
            class="wp100"
            placeholder="请输入"
            v-model="form.name"
          ></el-input>
        </el-form-item>
        <div class="bg">
          <div class="part-title flex-bt">
            <div>
              <el-icon><CaretBottom /></el-icon>产出物
            </div>
            <el-icon><RefreshRight /></el-icon>
          </div>
          <el-row>
            <el-col :span="12">
              <el-form-item label="名称" prop="mainOutputName">
                <el-input
                  class="wp100"
                  placeholder="请输入"
                  v-model="form.mainOutputName"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="占比（%）" prop="mainOutputProportion">
                <el-input
                  disabled
                  class="wp100"
                  type="number"
                  placeholder="请输入"
                  v-model="form.mainOutputProportion"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="数量" prop="mainOutputQuantity">
                <el-input
                  class="wp100"
                  type="number"
                  placeholder="请输入"
                  v-model="form.mainOutputQuantity"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                :label="'单位：' + form.mainOutputUnit"
                prop="mainOutputUnit"
              >
                <el-cascader
                  class="wp100"
                  v-model="unitV"
                  :options="unitsOptions"
                  :props="casprops"
                  placeholder=""
                  :show-all-levels="false"
                  ref="unitForm"
                  @change="unitChange"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label="数据说明" prop="mainOutputDesc">
            <el-input
              class="wp100"
              placeholder="请输入"
              v-model="form.mainOutputDesc"
            ></el-input>
          </el-form-item>
          <div v-if="form.sideProducts && form.sideProducts.length > 0">
            副产出物
          </div>
          <!-- 副产出物 -->
          <template v-for="(p, index) in form.sideProducts" :key="index">
            <el-row>
              <el-col :span="12">
                <el-form-item class="is-required" label="名称" prop="">
                  <el-input
                    class="wp100"
                    placeholder="请输入"
                    v-model="p.name"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item class="is-required" label="占比（%）">
                  <el-input
                    disabled
                    class="wp100"
                    type="number"
                    placeholder="请输入"
                    v-model="p.proportion"
                    @change="(v) => changeQuantity(v, index)"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item class="is-required" label="数量">
                  <el-input
                    class="wp100"
                    type="number"
                    placeholder="请输入"
                    v-model="p.quantity"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item class="is-required" label="单位">
                  <el-cascader
                    class="wp100"
                    v-model="p.unitV"
                    :options="unitsOptions"
                    :props="casprops"
                    @change="(v) => unitChange2(v, index)"
                    placeholder=""
                    :show-all-levels="false"
                    :ref="'unitForm' + index"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </template>
          <div
            @click="addSidePro"
            class="add-btn"
            :class="{ disabled: !showAddSidePro }"
          >
            <el-icon><CirclePlus /></el-icon>添加副产出物
          </div>
        </div>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close(formRef)">取 消</el-button>
        <el-button type="primary" @click="confirm(formRef)">保 存</el-button>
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
import { ElMessage } from 'element-plus'
import { getParentsByLabel } from './unitShow'

const casprops = {
  expandTrigger: 'click',
  value: 'label',
}
const props = defineProps({
  show: {
    type: Boolean,
  },
  pid: {
    type: [Number, String],
    default: '',
  },
  processType: {
    type: String,
    default: '',
  },
  product_id: {
    type: [Number, String],
    default: '',
  },
})
const { proxy } = getCurrentInstance()
const emits = defineEmits(['close', 'confirm'])
const showDialog = ref(false)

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
let formRef = ref(null)
/**
 * form数据 接口数据样例
 */
const form = ref({
  product_id: 10,
  name: '',
  mainOutputQuantity: 100, //产出物数量
  mainOutputProportion: 100, //产出物占比
  mainOutputName: '', //产出物名称
  mainOutputUnit: '', //产出物单位
  mainOutputDesc: '', //产出物描述
  sideProducts: [
    // {
    //   name: '',
    //   proportion: '',
    //   quantity: '',
    //   unit: '',
    // },
  ], //
})
const resetForm = () => {
  form.value = {
    product_id: 10,
    name: '',
    mainOutputQuantity: 100, //产出物数量
    mainOutputProportion: 100, //产出物占比
    mainOutputName: '', //产出物名称
    mainOutputUnit: '', //产出物单位
    mainOutputDesc: '', //产出物描述
    sideProducts: [
      // {
      //   name: '',
      //   proportion: '',
      //   quantity: '',
      //   unit: '',
      // },
    ], //
  }
}
const rules = reactive({
  name: { required: true, message: '必填项', trigger: 'blur' },
  mainOutputName: { required: true, message: '必填项', trigger: 'blur' },
  mainOutputProportion: { required: true, message: '必填项', trigger: 'blur' },
  mainOutputQuantity: { required: true, message: '必填项', trigger: 'blur' },
  mainOutputUnit: { required: true, message: '必填项', trigger: 'blur' },
})
const unitChange = (v) => {
  let node = unitForm.value.getCheckedNodes(true)
  let curLabel = node[0].label
  form.value.mainOutputUnit = curLabel
}

const unitChange2 = (v, index) => {
  form.value.sideProducts[index].unit = v[v.length - 1]
  console.log(form.value.sideProducts[index].unit)
}

const addSidePro = () => {
  if (showAddSidePro.value) {
    if(Object.prototype.toString.call(form.value.sideProducts) != '[object Array]') {
      form.value.sideProducts = []
    }
    form.value.sideProducts.push({
      name: '', //名称
      proportion: '', //百分比
      quantity: 10, //数量
      unit: '',
    })
  }
}

const getProcess = async () => {
  let res = await proxy.api.life.getOneProcess(props.pid)
  if (res.code == 200) {
    console.log(res.data)
    if (res.data.processName) {
      res.data.name = res.data.processName
    }
    form.value = res.data
    if (form.value.mainOutputUnit) {
      unitV.value = getParentsByLabel(
        unitsOptions.value,
        form.value.mainOutputUnit
      )
    }
    if (
      Object.prototype.toString.call(form.value.sideProducts) ==
      '[object Array]'
    ) {
      form.value.sideProducts.forEach((it) => {
        if (it.unit) {
          it.unitV = getParentsByLabel(unitsOptions.value, it.unit)
        }
      })
    }
  }
}
watch(
  () => props.show,
  async (value) => {
    showDialog.value = value
    if (value) {
      resetForm()
      await getUnits()
      if (props.pid) {
        getProcess()
      }
    }
  },
  { immediate: true }
)
const showAddSidePro = ref(false)
watch(
  () => form,
  (value) => {
    if (
      value.name != '' &&
      value.mainOutputName != '' &&
      value.mainOutputProportion != '' &&
      value.mainOutputQuantity != '' &&
      value.mainOutputUnit != ''
    ) {
      showAddSidePro.value = true
    }
  },
  { deep: true }
)
const changeQuantity = (val, index) => {
  val *= 1
  if (!isNaN(val)) {
    let total = 0
    form.value.sideProducts.forEach((v) => {
      v.proportion *= 1
      if (!isNaN(v.proportion)) {
        total += v.proportion
      }
    })
    form.value.mainOutputProportion = 100 - total
  }
}
const close = () => {
  emits('close')
}
const editProcess = async () => {
  let res = await proxy.api.life.editProcess(props.pid, {
    ...form.value,
    product_id: props.product_id,
  })
  if (res.code == 200) {
    ElMessage.success('编辑成功')
    emits('confirm')
  } else {
    ElMessage.error(res.message)
  }
}
const createProcess = async () => {
  let res = await proxy.api.life.addProcess({
    ...form.value,
    process_type: props.processType,
    product_id: props.product_id,
  })
  if (res.code == 200) {
    ElMessage.success('编辑成功')
    emits('confirm')
  } else {
    ElMessage.error(res.message)
  }
}
const confirm = (formRef) => {
  formRef.validate((valid) => {
    if (valid) {
      if (props.pid) {
        editProcess()
      } else {
        createProcess()
      }
    }
  })
}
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
.add-btn {
  display: flex;
  font-size: 12px;
  align-items: center;
  color: #1f4b3f;
  .el-icon {
    margin-right: 5px;
    font-size: 16px;
  }
  &.disabled {
    color: #999;
  }
}
</style>
