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
          <el-form-item label="所属工序" prop="process">
            <el-select
              v-model="form.process"
              placeholder="Select"
              style="width: 320px"
            >
              <el-option
                v-for="item in processArr"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-row>
            <el-col :span="12">
              <el-form-item label="类型" prop="type">
                <el-select
                  v-model="form.type"
                  placeholder="Select"
                  style="width: 320px"
                >
                  <el-option
                    v-for="item in typeArr"
                    :key="item"
                    :label="item"
                    :value="item"
                  />
                </el-select>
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
              <el-form-item label="数量" prop="quantity">
                <el-input
                  class="wp100"
                  placeholder="请输入"
                  v-model="form.quantity"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item :label="'单位：' + form.unit" prop="unit">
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
              <el-form-item label="数据来源" prop="dataSource">
                <el-select
                  v-model="form.dataSource"
                  placeholder="Select"
                  style="width: 320px"
                >
                  <el-option
                    v-for="item in dataSourceArr"
                    :key="item.name"
                    :label="item.name"
                    :value="item.name"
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
          <el-form-item label="碳排放因子" class="is-required">
            <div class="c-factor-custom" v-if="form.factorType == 1">
              找不到对应过程？<el-link @click="toggleFactor" type="primary"
                >手动输入</el-link
              >碳排放因子
            </div>
            <div class="c-factor-custom" v-else>
              <el-link @click="toggleFactor" type="primary">切换选择</el-link
              >数据来源
            </div>
            <div
              v-if="form.factorType == 1"
              class="c-add-factor"
              @click="openFactor(-1)"
            >
              <div v-if="form.factor_id">【 {{ form.factor_value }}】</div>
              <div v-if="form.factor_id == 0">
                <el-button
                  class="mr10"
                  size="small"
                  type="success"
                  :icon="Plus"
                  circle
                  plain
                />添加碳排放因子
              </div>
              <div v-else><el-link type="primary">替换</el-link>碳排放因子</div>
            </div>
          </el-form-item>
          <div v-if="form.factorType == 0">
            <el-row>
              <el-col :span="9">
                <el-form-item label="碳排放因子" class="is-required">
                  <el-input
                    class="wp100"
                    type="number"
                    v-model="form.factor.value"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="单位" class="is-required">
                  <el-select
                    class="wp100"
                    v-model="form.factor.unit"
                    placeholder="Select"
                    style="width: 320px"
                  >
                    <el-option
                      v-for="item in ['gCO₂e', 'kgCO₂e']"
                      :key="item"
                      :label="item"
                      :value="item"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="1">
                <div class="pt20 mt20 f16 tc">/</div>
              </el-col>
              <el-col :span="6">
                <el-form-item label="单位">
                  <el-input
                    class="wp100"
                    v-model="form.unit"
                    disabled
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-form-item label="数据来源" class="is-required">
              <el-select
                v-model="form.factor.dataSource"
                placeholder="Select"
                style="width: 320px"
              >
                <el-option
                  v-for="item in factorSourceArr"
                  :key="item"
                  :label="item"
                  :value="item"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="碳排放因子取值说明">
              <el-input
                class="wp"
                type="textarea"
                v-model="form.factor.desc"
              ></el-input>
            </el-form-item>
          </div>
        </div>
        <div class="minh" v-if="tabIndex == 1">
          <el-form-item label="是否需要运输" prop="transport">
            <div class="transport-box">
              <a
                class="transport"
                :class="{ active: form.isTransport }"
                @click="toggleTransportType"
                href="javascript:;"
                >需要运输</a
              >
              <a
                class="transport"
                :class="{ active: !form.isTransport }"
                href="javascript:;"
                @click="toggleTransportType"
                >不需要运输</a
              >
            </div>
          </el-form-item>
          <div v-if="form.isTransport">
            <el-form-item
              :label="form.quantity + '/' + form.unit + '运输毛重'"
              prop="weight"
            >
              <el-input
                class="wp100"
                placeholder="请输入"
                type="number"
                v-model="form.transport.weight"
              ></el-input>
            </el-form-item>
            <div
              class="bg"
              v-for="(r, index) in form.transport.roads"
              :key="index"
            >
              <div class="part-title flex-bt">
                <div>
                  <el-icon v-if="r.is_open" @click="toggleRoad(index)"
                    ><CaretBottom
                  /></el-icon>
                  <el-icon v-else @click="toggleRoad(index)"
                    ><CaretRight
                  /></el-icon>
                  路段{{ index + 1 }}
                </div>
                <el-icon @click="resetRoad(index)"><RefreshRight /></el-icon>
              </div>
              <div v-if="r.is_open">
                <div class="road-add-factor-wrap mb20">
                  <div class="c-factor-custom" v-if="r.factorType == 1">
                    找不到对应过程？<el-link
                      @click="toggleRoadFactor(index)"
                      type="primary"
                      >手动输入</el-link
                    >碳排放因子
                  </div>
                  <div class="c-factor-custom" v-else>
                    <el-link @click="toggleRoadFactor(index)" type="primary"
                      >切换选择</el-link
                    >数据来源
                  </div>
                  <div
                    class="road-add-factor"
                    v-if="r.factorType == 1"
                    @click="openFactor(index)"
                  >
                    {{ r.factor_value }}
                    <div v-if="!r.factor_id">
                      <!-- <el-icon><Plus /></el-icon> -->
                      <el-link type="primary">添加碳排放因子</el-link>
                    </div>
                    <el-link class="ml5" type="primary" v-else
                      >重新选择</el-link
                    >
                  </div>
                  <div v-else>
                    <el-row>
                      <el-col :span="9">
                        <el-form-item label="碳排放因子" class="is-required">
                          <el-input
                            class="wp100"
                            type="number"
                            v-model="r.factor.value"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="单位" class="is-required">
                          <el-select
                            class="wp100"
                            v-model="r.factor.unit"
                            placeholder="Select"
                            style="width: 320px"
                          >
                            <el-option
                              v-for="item in ['gCO₂e', 'kgCO₂e']"
                              :key="item"
                              :label="item"
                              :value="item"
                            />
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="1">
                        <div class="pt20 mt20 f16 tc">/</div>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="单位">
                          <el-input
                            class="wp100"
                            value="kg*km"
                            disabled
                          ></el-input>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-form-item label="数据来源" class="is-required">
                      <el-select
                        v-model="r.factor.dataSource"
                        placeholder="Select"
                        style="width: 320px"
                      >
                        <el-option
                          v-for="item in factorSourceArr"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                    <el-form-item label="碳排放因子取值说明">
                      <el-input
                        class="wp"
                        type="textarea"
                        v-model="r.factor.desc"
                      ></el-input>
                    </el-form-item>
                  </div>
                </div>

                <el-row>
                  <el-col :span="12">
                    <el-form-item label="始发地 ">
                      <el-input
                        class="wp100"
                        placeholder="请输入"
                        v-model="r.from"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="目的地">
                      <el-input
                        class="wp100"
                        placeholder="请输入"
                        v-model="r.to"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="距离（km）">
                      <el-input
                        class="wp100"
                        type="number"
                        placeholder="请输入"
                        v-model="r.distance"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="交通工具">
                      <el-select
                        v-model="r.traffic"
                        placeholder="Select"
                        style="width: 320px"
                      >
                        <el-option
                          v-for="item in trafficTools"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="备注">
                      <el-input
                        class="wp100"
                        type="number"
                        placeholder="请输入"
                        v-model="r.extra_info"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
            </div>
            <div class="add-transport" @click="addRoad">
              <el-icon><CirclePlusFilled /></el-icon>
              新增路段
            </div>
          </div>
        </div>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close(formRef)">取 消</el-button>
        <el-button
          type="primary"
          @click="prevStep(formRef)"
          v-if="tabIndex == 1"
          >上一步</el-button
        >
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
  process: {
    type: Object,
    default: () => {
      return {}
    },
  },
  dataid: {
    type: [String, Number],
  },
  product_id: {
    type: [Number, String],
    default: '',
  },
})
const { proxy } = getCurrentInstance()
const emits = defineEmits(['close', 'confirm'])

const showDialog = ref(false)
/**
 * form数据  数据样例
 */
// 工序列表数据样例
const processArr = ref([])
const getProcessList = async () => {
  let res = await proxy.api.life.getProcessList(props.product_id)
  if (res.code == 200) {
    if (Object.prototype.toString.call(res.data) == '[object Array]') {
      processArr.value = res.data
    }
  }
}
// 产品类型
const typeArr = ref([])
const getTypes = async () => {
  let res = await proxy.api.life.getProTypes()
  if (res.code == 200) {
    if (Object.prototype.toString.call(res.data) == '[object Array]') {
      typeArr.value = res.data
    }
  }
}
// 数据来源列表数据样例
const dataSourceArr = ref([])
const getDataSource = async () => {
  let res = await proxy.api.life.getDataSource()
  if (res.code == 200) {
    if (Object.prototype.toString.call(res.data) == '[object Array]') {
      dataSourceArr.value = res.data
    }
  }
}
// 因子数据来源数据样例
const factorSourceArr = ref([])
const getFactorDataSource = async () => {
  let res = await proxy.api.life.getFactorDataSource()
  if (res.code == 200) {
    if (Object.prototype.toString.call(res.data) == '[object Array]') {
      factorSourceArr.value = res.data
    }
  }
}
// 交通工具数据样例
const trafficTools = ref([])
const getTraffics = async () => {
  let res = await proxy.api.life.getTraffics()
  if (res.code == 200) {
    trafficTools.value = res.data
  }
}
const init = () => {
  getDataSource()
  getProcessList()
  getTypes()
  getFactorDataSource()
  getTraffics()
}

let formRef = ref(null)
const form = ref({
  process: '', //所属工序
  type: '',
  name: '',
  quantity: '', //数量
  unit: '',
  dataSource: '',
  description: '',
  factor_id: 0,
  factor_value: '',
  factorType: 1, //0表示手动 1表示库中选择
  factor: {
    value: 1,
    unit: 'kgCO₂e',
    dataSource: '',
    desc: '', //描述
  },
  isTransport: false,
  transport: {
    weight: '',
    roads: [
      {
        from: '',
        to: '',
        distance: '',
        traffic: '',
        factor_id: 0,
        factor_value: '',
        extra_info: '',
        is_open: true,
        factorType: 1, //0表示手动 1表示库中选择
        factor: {
          value: '',
          unit: 'kgCO₂e',
          dataSource: '',
          desc: '', //描述
        },
      },
    ],
  },
})
const resetForm = () => {
  tabIndex.value = 0
  form.value = {
    process: '', //所属工序
    type: '',
    name: '',
    quantity: '', //数量
    unit: '',
    dataSource: '',
    description: '',
    factor_id: 0,
    factor_value: '',
    factorType: 1, //0表示手动 1表示库中选择
    factor: {
      value: '',
      unit: 'kgCO₂e',
      dataSource: '',
      desc: '', //描述
    },
    isTransport: false, //是否需要运输
    transport: {
      weight: '',
      roads: [
        {
          from: '',
          to: '',
          distance: '',
          traffic: '',
          factor_id: 0,
          factor_value: '',
          extra_info: '',
          is_open: true,
          factorType: 1, //0表示手动 1表示库中选择
          factor: {
            value: '',
            unit: 'kgCO₂e',
            dataSource: '',
            desc: '', //描述
          },
        },
      ],
    },
  }
  console.log(form.value)
}
const resetRoad = (index) => {
  form.value.transport.roads[index] = {
    from: '',
    to: '',
    distance: '',
    traffic: '',
    factor_id: 0,
    factor_value: '',
    extra_info: '',
    is_open: true,
    factorType: 1, //0表示手动 1表示库中选择
    factor: {
      value: '',
      unit: 'kgCO₂e',
      dataSource: '',
      desc: '', //描述
    },
  }
}
const toggleRoad = (index) => {
  form.value.transport.roads[index].is_open =
    !form.value.transport.roads[index].is_open
}
const rules = reactive({
  process: { required: true, message: '必填项', trigger: 'blur' }, //所属工序
  type: { required: true, message: '必填项', trigger: 'blur' },
  name: { required: true, message: '必填项', trigger: 'blur' },
  quantity: { required: true, message: '必填项', trigger: 'blur' }, //数量
  unit: { required: true, message: '必填项', trigger: 'blur' },
  dataSource: { required: true, message: '必填项', trigger: 'blur' },
})
const close = () => {
  resetForm()
  emits('close')
}
const prevStep = () => {
  tabIndex.value = 0
}
const nextStep = (formRef) => {
  // formRef.validate((valid) => {
  //   if (valid) {
  tabIndex.value = 1
  //   }
  // })
  // 手动
  if (form.value.factorType == 1) {
  }
}
const getOneIo = async () => {
  let res = await proxy.api.life.getOneIo(props.dataid)
  if (res.code == 200) {
    try {
      res.data.transport.roads.forEach((it) => {
        it.is_open = true
      })
    } catch (e) {}
    form.value = res.data
    if (form.value.unit) {
      unitV.value = getParentsByLabel(unitsOptions.value, form.value.unit)
    }
  } else {
    ElMessage.error(res.message)
  }
}
const createIo = async () => {
  let res = await proxy.api.life.createIo({ ...form.value, proxyType: 'entry' })
  if (res.code == 200) {
    emits('confirm')
  } else {
    ElMessage.error(res.message)
  }
}
const editIo = async () => {
  let res = await proxy.api.life.editIo(props.dataid, {
    ...form.value,
    proxyType: 'entry',
  })
  if (res.code == 200) {
    emits('confirm')
  } else {
    ElMessage.error(res.message)
  }
}
const confirm = (formRef) => {
  // formRef.validate((valid) => {
  // if (valid) {
  // }
  // })
  if (props.dataid) {
    editIo()
  } else {
    createIo()
  }
}
const toggleTransportType = () => {
  form.value.isTransport = !form.value.isTransport
}
// 单位
const unitV = ref('')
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
  form.value.unit = curLabel
}

const tabIndex = ref(0)
const handleClick = (index) => {
  tabIndex.value = index
}
/**选择因子 */
const roadFactorIndex = ref(-1)
const showFactor = ref(false)
const factorChange = (v) => {
  console.log(v, roadFactorIndex.value)
  if (roadFactorIndex.value != -1) {
    form.value.transport.roads[roadFactorIndex.value].factor_id = v.id
    form.value.transport.roads[roadFactorIndex.value].factor_value = v.name
  } else {
    form.value.factor_id = v.id
    form.value.factor_value = v.name
  }
  showFactor.value = false
}
const openFactor = (index) => {
  roadFactorIndex.value = index
  showFactor.value = true
}
const closeFactor = () => {
  roadFactorIndex.value = -1
  showFactor.value = false
}
/**
 * 0表示手动
 * 1表示库中选择
 */
const toggleFactor = () => {
  if (form.value.factorType == 0) {
    form.value.factorType = 1
  } else {
    form.value.factorType = 0
  }
}
const toggleRoadFactor = (index) => {
  if (form.value.transport.roads[index].factorType == 0) {
    form.value.transport.roads[index].factorType = 1
  } else {
    form.value.transport.roads[index].factorType = 0
  }
}
const addRoad = () => {
  form.value.transport.roads.push({
    from: '',
    to: '',
    distance: '',
    traffic: '',
    factor_id: '',
    factor_value: '',
    extra_info: '',
    is_open: true,
    factorType: 1, //0表示手动 1表示库中选择
    factor: {
      value: '',
      unit: 'kgCO₂e',
      dataSource: '',
      desc: '', //描述
    },
  })
}
watch(
  () => props.show,
  async (value) => {
    showDialog.value = value
    if (value) {
      init()
      resetForm()
      await getUnits()
      if (props.dataid) {
        getOneIo()
      }
      form.value.process = props.process.id * 1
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
.c-factor-custom {
  width: 100%;
  display: flex;
  margin-top: -34px;
  display: flex;
  justify-content: flex-end;
}
.road-add-factor-wrap {
  border: 1px dashed #d4d6db;
  border-radius: 4px;
  padding: 6px;
  font-size: 14px;
  .c-factor-custom {
    margin-top: 0;
  }
  .road-add-factor {
    width: 100%;
    padding: 10px 0 20px;
    text-align: center;
    cursor: pointer;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
