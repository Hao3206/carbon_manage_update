<template>
  <div>
    <div class="c-page-title">
      <div class="flex-c">
        <div class="c-back" @click="goBack">
          <el-icon><Back /></el-icon>
        </div>
        因子详情
      </div>
      <div>
        <el-button type="primary" @click="saveFactor">
          <i class="iconfont icon-save mr5 f12"></i>保存
        </el-button>
      </div>
    </div>
    <div class="filters-wrap">
      <el-form
        class="flex-bt"
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
      >
        <el-form-item label="因子名称" prop="typeName">
          <el-input v-model="form.typeName" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="产品大类">
          <el-input
            v-model="form.productCategory"
            placeholder="请输入"
          ></el-input>
        </el-form-item>

        <el-form-item label="因子单位" prop="preUnit">
          <el-input v-model="form.preUnit" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="产品1级分类">
          <el-input v-model="form.firstClass" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="产品2级分类">
          <el-input v-model="form.secondClass" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="产品3级分类">
          <el-input v-model="form.thirdClass" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="产品工艺">
          <el-input v-model="form.process" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="测算地区">
          <el-input v-model="form.checkArea" placeholder="请输入"></el-input>
        </el-form-item>

        <el-form-item label="适用地区">
          <el-input v-model="form.area" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item class="wp" label="描述">
          <el-input
            type="textarea"
            v-model="form.otherDescription"
            placeholder="请输入"
          ></el-input>
        </el-form-item>
      </el-form>
    </div>
    <div class="list pt20">
      <div class="part-title flex-bt">
        生命周期影响评价（LCIA）
        <el-button :icon="Setting" @click="openSet">因子配置</el-button>
      </div>
      <el-table
        :data="tableData.records"
        border
        style="width: 100%"
        :row-class-name="tableRowClassName"
      >
        <el-table-column
          :show-overflow-tooltip="true"
          prop="typeName"
          label="因子类别"
          width="180"
        />
        <el-table-column
          prop="index"
          label="指标"
          :show-overflow-tooltip="true"
          width="180"
        ></el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="abbreviate"
          label="缩写"
          width="120"
        />
        <el-table-column
          :show-overflow-tooltip="true"
          prop="preUnit"
          label="单位"
          width="220"
        />
        <el-table-column
          :show-overflow-tooltip="true"
          prop="data"
          label="数据"
          width="120"
        />
        <el-table-column
          :show-overflow-tooltip="true"
          prop="contributor"
          label="数据贡献者"
          width="180"
        >
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="contact"
          label="数据贡献者联系方式"
          width="180"
        >
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="contact"
          label="原始数据采集时间"
          width="180"
        >
          <template #default="scope">
            {{ scope.row.checkStartTime }}-{{ scope.row.checkEndTime }}
          </template>
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="reference"
          label="数据参考文献"
          width="180"
        >
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="otherDescription"
          label="其他描述"
        >
        </el-table-column>
      </el-table>
      <!-- <div class="flex-r pt20">
        <el-pagination
          background
          layout="prev, pager, next"
          :total="900"
          :page-size="20"
          :current-page="curPage"
          @current-change="handleCurrentChange"
        />
      </div> -->
    </div>
  </div>
  <setFactorVue
    :show="showSet"
    @confirm="saveSet"
    @close="cancelSet"
  ></setFactorVue>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Setting, Plus } from '@element-plus/icons-vue'
const router = useRouter()
const tableRowClassName = ({ row, rowIndex }) => {
  if (rowIndex % 2 == 0) {
    return 'bg-lightgreen'
  } else {
    return ''
  }
}
const showSet = ref(false)
const openSet = () => {
    showSet.value = true
}
const saveSet = (form) => {
    showSet.value = false
}
const cancelSet = () => {
    showSet.value = false
}
const goBack = () => {
  router.go(-1)
}
const form = ref({
  typeName: '',
  productCategory: '',
  preUnit: '',
  firstClass: '',
  secondClass: '',
  thirdClass: '',
  process: '',
  checkArea: '',
  area: '',
})
const rules = ref({
  typeName: { required: true, message: '必填项', trigger: 'blur' },
  preUnit: { required: true, message: '必填项', trigger: 'blur' },
})
const formRef = ref(null)
const saveFactor = () => {
  formRef.value.validate((valid, fields) => {
    if (valid) {
      ElMessage({
        message: '保存成功',
        type: 'success',
      })
      console.log('submit!')
    } else {
      console.log('error submit!', fields)
    }
  })
}
const tableData = ref({
  records: [
    {
      id: null,
      factorId: null,
      type: 'GWP',
      typeName: '气候变化',
      num: 1,
      value: null,
      preUnit: 'kg CO2-Eq',
      standard: null,
      method: 'CML v4.8 2016',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'GWP100a',
      abbreviate: 'GWP',
      priorityDisplay: null,
      data: 1.37,
      categoryMdsKey: 'factorLibrary.factorLibrary.index.GWP',
      categoryKey: 'GWP',
      backendKey: 'GWP',
      indicator: 'GWP100a',
      checkEndTime: '2019/01/01',
      checkStartTime: '2019/01/01',
    },
    {
      id: null,
      factorId: null,
      type: 'ODP',
      typeName: '臭氧消耗',
      num: 2,
      value: null,
      preUnit: 'kg CFC-11-Eq',
      standard: null,
      method: 'CML v4.8 2016',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'ozone depletion',
      abbreviate: 'ODP',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.ODP',
      categoryKey: 'ODP',
      backendKey: 'ODP',
      indicator: 'ozone depletion',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'HT-c',
      typeName: '人体毒性（致癌）',
      num: 3,
      value: null,
      preUnit: 'CTUh',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'comparative toxic unit for human ',
      abbreviate: 'CTUh',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.HT-c',
      categoryKey: 'HT-c',
      backendKey: 'CTUhC',
      indicator: 'comparative toxic unit for human',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'HT-nc',
      typeName: '人体毒性（非致癌）',
      num: 4,
      value: null,
      preUnit: 'CTUh',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'comparative toxic unit for human ',
      abbreviate: 'CTUh',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.HT-nc',
      categoryKey: 'HT-nc',
      backendKey: 'CTUhNC',
      indicator: 'comparative toxic unit for human',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'PM',
      typeName: '颗粒物',
      num: 5,
      value: null,
      preUnit: 'disease incidence',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'impact on human health',
      abbreviate: 'PM',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.PM',
      categoryKey: 'PM',
      backendKey: 'PMF',
      indicator: 'impact on human health',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'IRP',
      typeName: '电离辐射（人体健康）',
      num: 6,
      value: null,
      preUnit: 'kBq U235-Eq',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'human exposure efficiency relative to u235',
      abbreviate: 'IRP',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.IRP',
      categoryKey: 'IRP',
      backendKey: 'IRP',
      indicator: 'human exposure efficiency relative to u235',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'POCP',
      typeName: '光化学臭氧（人体健康）',
      num: 7,
      value: null,
      preUnit: 'kg NMVOC-Eq',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'tropospheric ozone concentration increase',
      abbreviate: 'POCP',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.POCP',
      categoryKey: 'POCP',
      backendKey: 'POF',
      indicator: 'tropospheric ozone concentration increase',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'AP',
      typeName: '酸化',
      num: 8,
      value: null,
      preUnit: 'mol H+-Eq',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'accumulated exceedance',
      abbreviate: 'AP',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.AP',
      categoryKey: 'AP',
      backendKey: 'AP',
      indicator: 'accumulated exceedance',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'AE',
      typeName: '富营养化（陆地）',
      num: 9,
      value: null,
      preUnit: 'mol N-Eq',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'accumulated exceedance',
      abbreviate: 'AE',
      priorityDisplay: null,
      categoryMdsKey: 'factorLibrary.factorLibrary.index.AE',
      categoryKey: 'AE',
      backendKey: 'AE',
      indicator: 'accumulated exceedance',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'P',
      typeName: '富营养化（淡水）',
      num: 10,
      value: null,
      preUnit: 'kg PO4-Eq',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'fraction of nutrients reaching freshwater end compartment',
      abbreviate: 'P',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.P',
      categoryKey: 'P',
      backendKey: 'P',
      indicator: 'fraction of nutrients reaching freshwater end compartment',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'N',
      typeName: '富营养化（海洋）',
      num: 11,
      value: null,
      preUnit: 'kg N-Eq',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'fraction of nutrients reaching marine end compartment',
      abbreviate: 'N',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.N',
      categoryKey: 'N',
      backendKey: 'N',
      indicator: 'fraction of nutrients reaching marine end compartment',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'ET',
      typeName: '生物毒性（淡水）',
      num: 12,
      value: null,
      preUnit: 'CTUe',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'comparative toxic unit for ecosystems',
      abbreviate: 'ET',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.ET',
      categoryKey: 'ET',
      backendKey: 'ET',
      indicator: 'comparative toxic unit for ecosystems',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'LU',
      typeName: '土地利用',
      num: 13,
      value: null,
      preUnit: 'dimensionless',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'soil quality index',
      abbreviate: 'SQI',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.LU',
      categoryKey: 'LU',
      backendKey: 'LU',
      indicator: 'soil quality index',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'WU',
      typeName: '水资源消耗',
      num: 14,
      value: null,
      preUnit: 'm3 world eq. deprived',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index:
        'user deprivation potential (deprivation-weighted water consumption)',
      abbreviate: 'WU',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.WU',
      categoryKey: 'WU',
      backendKey: 'WU',
      indicator:
        'user deprivation potential (deprivation-weighted water consumption)',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'MR',
      typeName: '资源消耗（矿物和金属）',
      num: 15,
      value: null,
      preUnit: 'kg Sb-Eq',
      standard: null,
      method: 'CML v4.8 2016',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'abiotic depletion potential: elements (ultimate reserves)',
      abbreviate: 'ADP:ultimate reserves',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.MR',
      categoryKey: 'MR',
      backendKey: 'ADP',
      indicator: 'abiotic depletion potential: elements (ultimate reserves)',
      checkStartTime: null,
      checkEndTime: null,
    },
    {
      id: null,
      factorId: null,
      type: 'ER',
      typeName: '资源消耗（化石）',
      num: 16,
      value: null,
      preUnit: 'MJ-Eq',
      standard: null,
      method: 'EF v3.0',
      dataCollectTime: null,
      reference: null,
      contributor: null,
      contact: null,
      uncertainty: null,
      otherDescription: null,
      registerTime: null,
      updateTime: null,
      index: 'abiotic depletion potential (ADP): fossil fuels',
      abbreviate: 'ADP:fossil fuels',
      priorityDisplay: null,

      categoryMdsKey: 'factorLibrary.factorLibrary.index.ER',
      categoryKey: 'ER',
      backendKey: 'ER',
      indicator: 'abiotic depletion potential (ADP): fossil fuels',
      checkStartTime: null,
      checkEndTime: null,
    },
  ],
})
</script>
<script>
import setFactorVue from './components/setFactor.vue'
export default {
  components: {
    setFactorVue,
  },
}
</script>
<style lang="scss" scoped>
.c-page-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.c-back {
  width: 27px;
  height: 27px;
  background: #e7e7e7;
  border-radius: 50%;
  line-height: 27px;
  text-align: center;
  margin-right: 20px;
  .el-icon {
    font-size: 20px;
  }
}
.filters-wrap {
  background: #ffffff;
  padding: 20px 24px;
  /* 卡片投影 */
  box-shadow: 0px 0px 8px rgba(63, 133, 107, 0.08);
  border-radius: 6px;
  .flex-bt {
    flex-wrap: wrap;
  }
}
.list {
  margin-top: 20px;
  padding: 24px 20px;
  background: #ffffff;
  box-shadow: 0px 0px 8px rgba(63, 133, 107, 0.08);
  border-radius: 6px;
}
.part-title {
  font-weight: 400;
  font-size: 20px;
  line-height: 25px;
  color: #191d23;
  padding-bottom: 24px;
}
</style>
<style scoped>
:deep().el-table thead.is-group th.el-table__cell {
  background: #fff;
}
:deep().bg-lightgreen {
  background: #f2f8f2 !important;
}
:deep().el-table tbody tr:hover > td {
  background-color: #c2ddcb !important;
}
:deep().el-form-item {
  /* padding-top: 20px;
  display: flex; */
  flex: calc(33% - 12px) 0 0;
}
:deep().wp.el-form-item {
  flex: 100% 0 0;
}
</style>
