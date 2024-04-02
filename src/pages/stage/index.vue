<template>
  <div>
    <div class="c-page-title">
      碳工作台
      <el-select
        class="w280"
        v-model="reportId"
        placeholder="请选择碳盘查报告"
        @change="changeReport"
      >
        <el-option
          v-for="item in reportsOptions"
          :key="item.report_id"
          :label="item.report_name"
          :value="item.report_id"
        />
      </el-select>
      <el-button v-if="!companyData" @click="openCompany('create')" class="ml20" type="primary"
        >填报企业信息</el-button
      >
      <el-button v-else @click="openCompany('edit')" class="ml20" type="primary"
        >修改企业信息</el-button
      >
    </div>
    <div class="c-part-one">
      <div class="brief">
        <div class="title">碳排概述</div>

        <div class="box-wrap">
          <div class="box">
            <div class="title2">
              <img src="~@/assets/images/icon-pie.png" alt="" />
              碳排总量<span class="unit">tCO₂e</span>
            </div>
            <div class="con">
              {{ carbonOverviewData.carbon_total }}<span class="unit"></span>
            </div>
            <div class="compare">
              上年<span class="ml10">{{
                carbonOverviewData.carbon_total_last_year
              }}</span>
              <span
                class="ml20 c-tag"
                :class="
                  carbonOverviewData.carbon_total_change_rate < 0 ? 'down' : ''
                "
                >{{ carbonOverviewData.carbon_total_change_rate }}%</span
              >
            </div>
          </div>
          <div class="box">
            <div class="title2">
              <img src="~@/assets/images/icon-power.png" alt="" />
              碳排放强度 <span class="unit">tCO₂e/万元</span>
            </div>
            <div class="con">
              {{ carbonOverviewData.carbon_intensity
              }}<span class="unit"></span>
            </div>
            <div class="compare">
              上年<span class="ml10">{{
                carbonOverviewData.carbon_intensity_last_year
              }}</span>
              <span
                class="ml20 c-tag"
                :class="
                  carbonOverviewData.carbon_total_change_rate < 0 ? 'down' : ''
                "
                >{{ carbonOverviewData.carbon_intensity_change_rate }}%</span
              >
            </div>
          </div>
          <!-- <div class="box">
            <div class="title2">
              <img src="~@/assets/images/icon-bar.png" alt="" />
              碳排水平 <span class="unit">较国家碳排标准</span>
            </div>
            <div class="circle">{{ carbonOverviewData.carbon_level }}</div>
          </div> -->
        </div>
      </div>
      <!-- <carbonIndex :data="carbonMetrics"></carbonIndex> -->
      <!-- <carbonIndex :data="productData"></carbonIndex> -->
    </div>
    <div class="c-part-two pb30">
      <div class="left">
        <detailVue :reportId="reportId" :data="carbonDetailsData"></detailVue>
      </div>
      <div class="right">
        <totalVue :data="carbonDetailsData"></totalVue>
      </div>
    </div>
  </div>
  <companyVue :show="showCompany" @close="closeCompany"></companyVue>
</template>

<script setup>
import { ref, reactive, getCurrentInstance, onMounted } from 'vue'
import { Plus, Delete, DocumentCopy, Download } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

import totalVue from './components/total.vue'
import detailVue from './components/detail.vue'
import carbonIndex from './components/carbon-index.vue'
import companyVue from './components/company.vue'

const { proxy } = getCurrentInstance()

const reportsOptions = ref([])
const reportId = ref(null) // 响应式引用，存储当前选中的reportId
const carbonOverviewData = reactive({
  carbon_total: '',
  carbon_total_last_year: '',
  carbon_total_change_rate: '',
  carbon_intensity: '',
  carbon_intensity_last_year: '',
  carbon_intensity_change_rate: '',
  carbon_level: '',
}) // 用来存储碳排概述数据的响应式对象

const getAllReports = async () => {
  let res = await proxy.api.examine.getAllReports()
  if (res.code == 200) {
    reportsOptions.value = res.data ? res.data : []
    try {
      reportId.value = res.data[0].report_id
      getCarbonOverview(reportId.value)
      getCarbonDetails(reportId.value)
      getCarbonMetrics(reportId.value)
      getReportProduct(reportId.value)
    } catch (e) {}
  }
}
getAllReports()

const changeReport = (selectedReportId) => {
  getCarbonOverview(selectedReportId)
  getCarbonDetails(selectedReportId)
  getReportProduct(selectedReportId)
}

const getCarbonOverview = async (id) => {
  let res = await proxy.api.stage.getCarbonOverview(id)
  if (res.code == 200) {
    Object.assign(carbonOverviewData, res.data)
  }
}
const carbonDetailsData = ref(null)
const getCarbonDetails = async (id) => {
  let res = await proxy.api.stage.getCarbonDetails(id)
  if (res.code == 200) {
    carbonDetailsData.value = res.data
  }
}
const productData = ref({})
const getReportProduct = async (id) => {
  let res = await proxy.api.stage.getReportProduct(id)
  // if(res.code == 200) {
  productData.value = res.products
  // }
  // console.log(res)
}
const carbonMetrics = ref([])
const getCarbonMetrics = async (id) => {
  let res = await proxy.api.stage.getCarbonMetrics(id)
  if (res.code == 200) {
    carbonMetrics.value = res.data
  }
}
// 企业相关
const showCompany = ref(false)
const openCompany = (type) => {
  showCompany.value = true
}
const closeCompany = () => {
  showCompany.value = false
}
const companyData = ref(null)
const getCompany = async () => {
  let res = await proxy.api.stage.getCompany()
  if(res.code == 200) {
    companyData.value = res.data
  }
}
onMounted(()=>{
  getCompany()
})
</script>

<script>
export default {
  components: {
    totalVue,
    detailVue,
    carbonIndex,
  },
}
</script>

<style lang="scss" scoped>
.c-part-one {
  display: flex;
  .c-index {
    flex: 1 0 0;
    box-shadow: 0px 0px 8px 0px rgba(63, 133, 107, 0.08);
    border-radius: 6px 6px 6px 6px;
  }
  .brief {
    width: 42.3%;
    // flex: 63.6% 0 0;
    flex: 42.3% 0 0;
    height: 261px;
    margin-right: 20px;
    padding: 0 20px 20px;
    background: #ffffff;
    box-shadow: 0px 0px 8px 0px rgba(63, 133, 107, 0.08);
    border-radius: 6px 6px 6px 6px;

    .title {
      font-size: 20px;
      padding: 20px 0;
      font-weight: 500;
      color: #191d23;
      line-height: 25px;
    }
    .box-wrap {
      display: flex;
      justify-content: space-between;
    }
    .box {
      width: calc(50% - 10px);
      height: 174px;
      justify-content: space-between;
      border-radius: 8px 8px 8px 8px;
      border: 1px solid #efefef;
      padding: 15px;
      .title2 {
        position: relative;
        padding-bottom: 12px;
        .unit {
          font-size: 12px;
          line-height: 25px;
          color: rgba(128, 128, 128, 0.8);
          padding-left: 10px;
        }
        img {
          width: 32px;
          height: 32px;
          position: absolute;
          left: 0;
          top: 0;
        }
        font-size: 14px;
        font-weight: 500;
        color: #191d23;
        line-height: 32px;
        padding-left: 50px;
      }
      .con {
        font-weight: 600;
        font-size: 40px;
        line-height: 54px;
        color: #191d23;
        .unit {
          padding-left: 17px;
          color: #808080;
          font-size: 12px;
          font-weight: 400;
          line-height: 1;
        }
      }
      .compare {
        padding-top: 10px;
        font-size: 14px;
        line-height: 25px;
        color: #808080;
        span {
          color: #474c54;
        }
      }
      .circle {
        width: 93px;
        line-height: 93px;
        text-align: center;
        border-radius: 50%;
        background: rgba(234, 107, 107, 0.1);
        color: #ea6b6b;
        font-size: 40px;
        font-weight: 600;
      }
      .c-tag {
        width: 52px;
        line-height: 24px;
        padding: 0 5px 0 20px;
        border-radius: 10px;
        font-size: 12px;
        font-weight: 500;
        color: #5bbb7b !important;
        background: rgba(91, 187, 123, 0.15) url(@/assets/images/icon-up.png)
          no-repeat 5px 40%/14px 14px;
      }
      .c-tag.down {
        color: #ea6b6b !important;
        background: rgba(234, 107, 107, 0.15) url(@/assets/images/icon-down.png)
          no-repeat 5px 40%/14px 14px;
      }
    }
  }
}
.c-part-two {
  display: flex;
  background: #fff;
  margin-top: 20px;
  padding: 0 20px;
  .left {
    width: 63.61%;
    flex: 63.61% 0 0;
    margin-right: 20px;
  }
  .right {
    flex: 1 0 0;
  }
}
</style>
