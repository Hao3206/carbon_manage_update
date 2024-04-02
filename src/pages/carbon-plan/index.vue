<template>
  <div>
    <div class="c-page-title flex-bt">
      碳排计划管理
      <template v-if="filters.type == 0">
        <el-button v-if="!editable" @click="setEditable">
          <span class="edit-icon"></span>编辑
        </el-button>
        <div v-else>
          <el-button @click="cancelEdit">取消</el-button>
          <el-button type="primary" @click="saveEdit">
            <i class="iconfont icon-save mr5 f12"></i>保存
          </el-button>
        </div>
      </template>
    </div>
    <div class="part">
      <div class="part-title">碳排目标</div>
      <div class="box flex-bt">
        <div class="cell">
          <div class="label">碳中和目标年份</div>
          <div class="data" v-if="!editable">
            <span class="green">{{ originForm.targetYear }}</span
            ><span class="unit">年</span>
          </div>
          <div class="data" v-else>
            <el-date-picker
              class="w280"
              v-model="form.targetYear"
              type="year"
              placeholder="请选择年份"
              :disabled-date="disDate"
            />
          </div>
        </div>
        <div class="cell">
          <div class="label">目标碳减排总量</div>
          <div class="data" v-if="!editable">
            <span class="yellow">{{ originForm.total }}</span
            ><span class="unit">tCO₂e</span>
          </div>
          <div class="data" v-else>
            <el-input class="w280" v-model="form.total"></el-input
            ><span class="unit">tCO₂e</span>
          </div>
        </div>
      </div>
    </div>
    <div class="part mt24">
      <div class="part-title flex-bt">
        <div>
          碳排计划
          <!-- multiple -->
          <el-select
            v-model="year"
            class="ml20"
            placeholder="年份"
            @change="changeYear"
          >
            <el-option
              v-for="item in yearOptions"
              :key="item"
              :label="item"
              :value="item"
            />
          </el-select>
        </div>
        <!-- <div class="c-tabs-header" v-if="!editable">
          <div
            @click="setFilterType(0)"
            :class="filters.type == 0 ? 'active' : ''"
          >
            月视图
          </div>
          <div
            @click="setFilterType(1)"
            :class="filters.type == 1 ? 'active' : ''"
          >
            年视图
          </div>
        </div> 
        <el-button type="primary" @click="openImport">
          <i class="iconfont icon-download mr5 f12"></i>
          批量导入数据
        </el-button>-->
      </div>
      <!-- 表格 -->
      <el-table
        v-if="filters.type == 0"
        :data="planMonthData"
        style="width: 100%"
        :row-class-name="tableRowClassName"
      >
        <!-- <el-table-column fixed> -->
        <el-table-column fixed prop="dataName" label="碳排数据" width="150" />
        <el-table-column prop="unit" label="单位" width="100" />
        <!-- </el-table-column> -->
        <el-table-column label="数据粒度" width="100" v-if="editable">
          <template #default="scope">
            <el-select v-model="scope.row.dataGranularity">
              <el-option
                v-for="item in granularityOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column :label="year + '总计'">
          <el-table-column prop="targetYearValue" label="目标" width="120">
            <template #default="scope">
              <span v-if="!editable">{{ scope.row.targetYearValue }}</span>
              <div v-else>
                <el-input
                  @blur="changeMonthTargetData(scope.$index)"
                  :disabled="scope.row.dataGranularity == 1"
                  v-model="scope.row.targetYearValue"
                ></el-input>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="actualYearValue" label="实际" width="120">
            <template #default="scope">
              <span v-if="!editable">{{ scope.row.actualYearValue }}</span>
              <div v-else>
                <el-input
                  @blur="changeMonthActualData(scope.$index)"
                  :disabled="scope.row.dataGranularity == 1"
                  v-model="scope.row.actualYearValue"
                ></el-input>
              </div>
            </template>
          </el-table-column>
        </el-table-column>
        <el-table-column v-for="i in 12" :key="i" :label="i + '月'">
          <el-table-column :prop="'targetMonth' + i" label="目标" width="120">
            <template #default="scope">
              <span v-if="!editable">{{ scope.row['targetMonth' + i] }}</span>
              <div v-else>
                <el-input
                  :disabled="scope.row.dataGranularity == 0"
                  v-model="scope.row['targetMonth' + i]"
                  @blur="calcuMonthTargetData(scope.$index)"
                ></el-input>
              </div>
            </template>
          </el-table-column>
          <el-table-column :prop="'actualMonth' + i" label="实际" width="120">
            <template #default="scope">
              <span v-if="!editable">{{ scope.row['actualMonth' + i] }}</span>
              <div v-else>
                <el-input
                  @blur="calcuMonthActualData(scope.$index)"
                  :disabled="scope.row.dataGranularity == 0"
                  v-model="scope.row['actualMonth' + i]"
                ></el-input>
              </div>
            </template>
          </el-table-column>
        </el-table-column>
      </el-table>
      <el-table
        v-else
        :data="planYearData"
        style="width: 100%"
        :row-class-name="tableRowClassName"
        ><!-- <el-table-column fixed> -->
        <el-table-column fixed prop="dataName" label="碳排数据" width="150" />
        <el-table-column prop="unit" label="单位" width="100" />

        <el-table-column v-for="i in planYears" :key="i" :label="i + '年'">
          <el-table-column :prop="'targetYear' + i" label="目标" width="120" />
          <el-table-column
            :prop="'actualYear' + i"
            label="实际"
          ></el-table-column>
        </el-table-column>
      </el-table>
    </div>
  </div>
  <importDataVue
    :show="showImport"
    @confirm="confirmImport"
    @close="closeImport"
  ></importDataVue>
</template>
<script setup>
import auth from '@/utils/auth'
import { computed, ref, getCurrentInstance, onMounted } from 'vue'
const { proxy } = getCurrentInstance()
const editable = ref(false)
let originForm = ref({
  targetYear: '',
  total: '',
})
const form = ref({})
const setEditable = () => {
  editable.value = true
  form.value = {
    targetYear: new Date(originForm.value.targetYear, 0, 1),
    total: originForm.value.total,
  }
}
const cancelEdit = () => {
  editable.value = false
}

const disDate = (d) => {
  if (d.getFullYear() > 2023) {
    return true
  }
  return false
}
let curYear = new Date().getFullYear()
const year = ref(curYear)
const yearOptions = ref([curYear])

// 表格数据
const filters = ref({
  type: 0, //0month 1year
  years: [],
})
const setFilterType = (type) => {
  filters.value.type = type
}

const showImport = ref(false)
const openImport = () => {
  showImport.value = true
}
const confirmImport = () => {
  showImport.value = false
}

const closeImport = () => {
  showImport.value = false
}

const granularityOptions = ref([
  {
    label: '按月',
    value: 1,
  },
  {
    label: '按年',
    value: 0,
  },
])
const planMonthData = ref([
  {
    unit: 'tCO\u2082e',
    year: curYear,
    dataName: '\u603b\u78b3\u6392\u91cf',
    dataType: 1,
    actualMonth1: 0,
    actualMonth2: 0,
    actualMonth3: 0,
    actualMonth4: 0,
    actualMonth5: 0,
    actualMonth6: 0,
    actualMonth7: 0,
    actualMonth8: 0,
    actualMonth9: 0,
    targetMonth1: 0,
    targetMonth2: 0,
    targetMonth3: 0,
    targetMonth4: 0,
    targetMonth5: 0,
    targetMonth6: 0,
    targetMonth7: 0,
    targetMonth8: 0,
    targetMonth9: 0,
    actualMonth10: 0,
    actualMonth11: 0,
    actualMonth12: 0,
    targetMonth10: 0,
    targetMonth11: 0,
    targetMonth12: 0,
    actualYearValue: 0,
    dataGranularity: 1,
    targetYearValue: 0,
  },
  {
    unit: 'tCO\u2082e',
    year: curYear,
    dataName: '\u78b3\u6392\u914d\u989d',
    dataType: 2,
    actualMonth1: 0,
    actualMonth2: 0,
    actualMonth3: 0,
    actualMonth4: 0,
    actualMonth5: 0,
    actualMonth6: 0,
    actualMonth7: 0,
    actualMonth8: 0,
    actualMonth9: 0,
    targetMonth1: 0,
    targetMonth2: 0,
    targetMonth3: 0,
    targetMonth4: 0,
    targetMonth5: 0,
    targetMonth6: 0,
    targetMonth7: 0,
    targetMonth8: 0,
    targetMonth9: 0,
    actualMonth10: 0,
    actualMonth11: 0,
    actualMonth12: 0,
    targetMonth10: 0,
    targetMonth11: 0,
    targetMonth12: 0,
    actualYearValue: 0,
    dataGranularity: 1,
    targetYearValue: 0,
  },
  {
    unit: 'tCO\u2082e',
    year: curYear,
    dataName: '\u603b\u51cf\u78b3\u91cf',
    dataType: 3,
    actualMonth1: 0,
    actualMonth2: 0,
    actualMonth3: 0,
    actualMonth4: 0,
    actualMonth5: 0,
    actualMonth6: 0,
    actualMonth7: 0,
    actualMonth8: 0,
    actualMonth9: 0,
    targetMonth1: 0,
    targetMonth2: 0,
    targetMonth3: 0,
    targetMonth4: 0,
    targetMonth5: 0,
    targetMonth6: 0,
    targetMonth7: 0,
    targetMonth8: 0,
    targetMonth9: 0,
    actualMonth10: 0,
    actualMonth11: 0,
    actualMonth12: 0,
    targetMonth10: 0,
    targetMonth11: 0,
    targetMonth12: 0,
    actualYearValue: 0,
    dataGranularity: 1,
    targetYearValue: 0,
  },
  {
    unit: '\u5428\u6807\u7164',
    year: curYear,
    dataName: '\u603b\u80fd\u6e90\u9700\u6c42',
    dataType: 4,
    actualMonth1: 0,
    actualMonth2: 0,
    actualMonth3: 0,
    actualMonth4: 0,
    actualMonth5: 0,
    actualMonth6: 0,
    actualMonth7: 0,
    actualMonth8: 0,
    actualMonth9: 0,
    targetMonth1: 0,
    targetMonth2: 0,
    targetMonth3: 0,
    targetMonth4: 0,
    targetMonth5: 0,
    targetMonth6: 0,
    targetMonth7: 0,
    targetMonth8: 0,
    targetMonth9: 0,
    actualMonth10: 0,
    actualMonth11: 0,
    actualMonth12: 0,
    targetMonth10: 0,
    targetMonth11: 0,
    targetMonth12: 0,
    actualYearValue: 0,
    dataGranularity: 1,
    targetYearValue: 0,
  },
  {
    unit: '1-4',
    year: curYear,
    dataName: '\u4ea7\u91cf',
    dataType: 5,
    actualMonth1: 0,
    actualMonth2: 0,
    actualMonth3: 0,
    actualMonth4: 0,
    actualMonth5: 0,
    actualMonth6: 0,
    actualMonth7: 0,
    actualMonth8: 0,
    actualMonth9: 0,
    targetMonth1: 0,
    targetMonth2: 0,
    targetMonth3: 0,
    targetMonth4: 0,
    targetMonth5: 0,
    targetMonth6: 0,
    targetMonth7: 0,
    targetMonth8: 0,
    targetMonth9: 0,
    actualMonth10: 0,
    actualMonth11: 0,
    actualMonth12: 0,
    targetMonth10: 0,
    targetMonth11: 0,
    targetMonth12: 0,
    actualYearValue: 0,
    dataGranularity: 1,
    targetYearValue: 0,
  },
  {
    unit: '\u5e73\u65b9\u7c73',
    year: curYear,
    dataName: '\u8425\u4e1a\u9762\u79ef',
    dataType: 6,
    actualMonth1: 0,
    actualMonth2: 0,
    actualMonth3: 0,
    actualMonth4: 0,
    actualMonth5: 0,
    actualMonth6: 0,
    actualMonth7: 0,
    actualMonth8: 0,
    actualMonth9: 0,
    targetMonth1: 0,
    targetMonth2: 0,
    targetMonth3: 0,
    targetMonth4: 0,
    targetMonth5: 0,
    targetMonth6: 0,
    targetMonth7: 0,
    targetMonth8: 0,
    targetMonth9: 0,
    actualMonth10: 0,
    actualMonth11: 0,
    actualMonth12: 0,
    targetMonth10: 0,
    targetMonth11: 0,
    targetMonth12: 0,
    actualYearValue: 0,
    dataGranularity: 1,
    targetYearValue: 0,
  },
  {
    unit: '\u00a510000',
    year: curYear,
    dataName: '\u8425\u6536\/\u4ea7\u503c',
    dataType: 7,
    actualMonth1: 0,
    actualMonth2: 0,
    actualMonth3: 0,
    actualMonth4: 0,
    actualMonth5: 0,
    actualMonth6: 0,
    actualMonth7: 0,
    actualMonth8: 0,
    actualMonth9: 0,
    targetMonth1: 0,
    targetMonth2: 0,
    targetMonth3: 0,
    targetMonth4: 0,
    targetMonth5: 0,
    targetMonth6: 0,
    targetMonth7: 0,
    targetMonth8: 0,
    targetMonth9: 0,
    actualMonth10: 0,
    actualMonth11: 0,
    actualMonth12: 0,
    targetMonth10: 0,
    targetMonth11: 0,
    targetMonth12: 0,
    actualYearValue: 0,
    dataGranularity: 1,
    targetYearValue: 0,
  },
  {
    unit: '1',
    year: curYear,
    dataName: '\u80fd\u8017\u5f3a\u5ea6',
    dataType: 8,
    actualMonth1: 0,
    actualMonth2: 0,
    actualMonth3: 0,
    actualMonth4: 0,
    actualMonth5: 0,
    actualMonth6: 0,
    actualMonth7: 0,
    actualMonth8: 0,
    actualMonth9: 0,
    targetMonth1: 0,
    targetMonth2: 0,
    targetMonth3: 0,
    targetMonth4: 0,
    targetMonth5: 0,
    targetMonth6: 0,
    targetMonth7: 0,
    targetMonth8: 0,
    targetMonth9: 0,
    actualMonth10: 0,
    actualMonth11: 0,
    actualMonth12: 0,
    targetMonth10: 0,
    targetMonth11: 0,
    targetMonth12: 0,
    actualYearValue: 0,
    dataGranularity: 1,
    targetYearValue: 0,
  },
  {
    unit: '3',
    year: 2023,
    dataName: '\u78b3\u6392\u5f3a\u5ea6',
    dataType: 9,
    actualMonth1: 0,
    actualMonth2: 0,
    actualMonth3: 0,
    actualMonth4: 0,
    actualMonth5: 0,
    actualMonth6: 0,
    actualMonth7: 0,
    actualMonth8: 0,
    actualMonth9: 0,
    targetMonth1: 0,
    targetMonth2: 0,
    targetMonth3: 0,
    targetMonth4: 0,
    targetMonth5: 0,
    targetMonth6: 0,
    targetMonth7: 0,
    targetMonth8: 0,
    targetMonth9: 0,
    actualMonth10: 0,
    actualMonth11: 0,
    actualMonth12: 0,
    targetMonth10: 0,
    targetMonth11: 0,
    targetMonth12: 0,
    actualYearValue: 0,
    dataGranularity: 1,
    targetYearValue: 0,
  },
])
const planYearData = ref([
  {
    dataType: 1,
    dataName: '总碳排量',
    unit: 'tCO₂e',
    planData: [
      { year: 2000, targetYearValue: null, actualYearValue: null },
      { year: 2001, targetYearValue: null, actualYearValue: null },
      { year: 2002, targetYearValue: null, actualYearValue: null },
      { year: 2003, targetYearValue: null, actualYearValue: null },
      { year: 2004, targetYearValue: null, actualYearValue: null },
      { year: 2022, targetYearValue: null, actualYearValue: null },
      { year: 2023, targetYearValue: 27666.72, actualYearValue: 24999.96 },
    ],
  },
  {
    dataType: 2,
    dataName: '碳排配额',
    unit: 'tCO₂e',
    planData: [
      { year: 2000, targetYearValue: null, actualYearValue: null },
      { year: 2001, targetYearValue: null, actualYearValue: null },
      { year: 2002, targetYearValue: null, actualYearValue: null },
      { year: 2003, targetYearValue: null, actualYearValue: null },
      { year: 2004, targetYearValue: null, actualYearValue: null },
      { year: 2022, targetYearValue: null, actualYearValue: null },
      { year: 2023, targetYearValue: 15000.0, actualYearValue: 400.0 },
    ],
  },
  {
    dataType: 3,
    dataName: '总减碳量',
    unit: 'tCO₂e',
    planData: [
      { year: 2000, targetYearValue: null, actualYearValue: null },
      { year: 2001, targetYearValue: null, actualYearValue: null },
      { year: 2002, targetYearValue: null, actualYearValue: null },
      { year: 2003, targetYearValue: null, actualYearValue: null },
      { year: 2004, targetYearValue: null, actualYearValue: null },
      { year: 2022, targetYearValue: null, actualYearValue: null },
      { year: 2023, targetYearValue: 33.0, actualYearValue: 33.0 },
    ],
  },
  {
    dataType: 4,
    dataName: '总能源需求',
    unit: '吨标煤',
    planData: [
      { year: 2000, targetYearValue: null, actualYearValue: null },
      { year: 2001, targetYearValue: null, actualYearValue: null },
      { year: 2002, targetYearValue: null, actualYearValue: null },
      { year: 2003, targetYearValue: null, actualYearValue: null },
      { year: 2004, targetYearValue: null, actualYearValue: null },
      { year: 2022, targetYearValue: null, actualYearValue: null },
      { year: 2023, targetYearValue: 33.0, actualYearValue: 33.0 },
    ],
  },
  {
    dataType: 5,
    dataName: '产量',
    unit: '1-4',
    planData: [
      { year: 2000, targetYearValue: null, actualYearValue: null },
      { year: 2001, targetYearValue: null, actualYearValue: null },
      { year: 2002, targetYearValue: null, actualYearValue: null },
      { year: 2003, targetYearValue: null, actualYearValue: null },
      { year: 2004, targetYearValue: null, actualYearValue: null },
      { year: 2022, targetYearValue: null, actualYearValue: null },
      { year: 2023, targetYearValue: 33.0, actualYearValue: 33.0 },
    ],
  },
  {
    dataType: 6,
    dataName: '营业面积',
    unit: '平方米',
    planData: [
      { year: 2000, targetYearValue: null, actualYearValue: null },
      { year: 2001, targetYearValue: null, actualYearValue: null },
      { year: 2002, targetYearValue: null, actualYearValue: null },
      { year: 2003, targetYearValue: null, actualYearValue: null },
      { year: 2004, targetYearValue: null, actualYearValue: null },
      { year: 2022, targetYearValue: null, actualYearValue: null },
      { year: 2023, targetYearValue: 27.75, actualYearValue: 0.25 },
    ],
  },
  {
    dataType: 7,
    dataName: '营收/产值',
    unit: '¥10000',
    planData: [
      { year: 2000, targetYearValue: null, actualYearValue: null },
      { year: 2001, targetYearValue: null, actualYearValue: null },
      { year: 2002, targetYearValue: null, actualYearValue: null },
      { year: 2003, targetYearValue: null, actualYearValue: null },
      { year: 2004, targetYearValue: null, actualYearValue: null },
      { year: 2022, targetYearValue: null, actualYearValue: null },
      { year: 2023, targetYearValue: 3.0, actualYearValue: 33.0 },
    ],
  },
  {
    dataType: 8,
    dataName: '能耗强度',
    unit: '1',
    planData: [
      { year: 2000, targetYearValue: null, actualYearValue: null },
      { year: 2001, targetYearValue: null, actualYearValue: null },
      { year: 2002, targetYearValue: null, actualYearValue: null },
      { year: 2003, targetYearValue: null, actualYearValue: null },
      { year: 2004, targetYearValue: null, actualYearValue: null },
      { year: 2022, targetYearValue: null, actualYearValue: null },
      { year: 2023, targetYearValue: 11.0, actualYearValue: 1.0 },
    ],
  },
  {
    dataType: 9,
    dataName: '碳排强度',
    unit: '3',
    planData: [
      { year: 2000, targetYearValue: null, actualYearValue: null },
      { year: 2001, targetYearValue: null, actualYearValue: null },
      { year: 2002, targetYearValue: null, actualYearValue: null },
      { year: 2003, targetYearValue: null, actualYearValue: null },
      { year: 2004, targetYearValue: null, actualYearValue: null },
      { year: 2022, targetYearValue: null, actualYearValue: null },
      { year: 2023, targetYearValue: 838.39, actualYearValue: 757.57 },
    ],
  },
])
const userInfo = ref({})
const planYears = ref([])
const changeMonthTargetData = (index) => {
  let it = planMonthData.value[index]
  let dataGranularity = it.dataGranularity
  let v = it.targetYearValue / 12
  if (dataGranularity == 0) {
    // 月
    for (let i = 1; i <= 12; i++) {
      it['targetMonth' + i] = v.toFixed(2)
    }
  }
}

const changeMonthActualData = (index) => {
  let it = planMonthData.value[index]
  let dataGranularity = it.dataGranularity
  let v = it.actualYearValue / 12
  if (dataGranularity == 0) {
    // 月
    for (let i = 1; i <= 12; i++) {
      it['actualMonth' + i] = v.toFixed(2)
    }
  }
}
const calcuMonthTargetData = (index) => {
  let it = planMonthData.value[index]
  let dataGranularity = it.dataGranularity
  if (dataGranularity == 1) {
    // 月
    it.targetYearValue = 0
    for (let i = 1; i <= 12; i++) {
      it.targetYearValue += it['targetMonth' + i] * 1
    }
    console.log(it.targetYearValue)
  }
}
const calcuMonthActualData = (index) => {
  let it = planMonthData.value[index]
  let dataGranularity = it.dataGranularity
  if (dataGranularity == 1) {
    // 月
    it.actualYearValue = 0
    for (let i = 1; i <= 12; i++) {
      it.actualYearValue += it['actualMonth' + i] * 1
    }
    console.log(it.actualYearValue)
  }
}

const getCarbonPlan = async () => {
  let res = await proxy.api.carbonPlan.getCarbonPlan(year.value)
  if (res && res.code == 200) {
    planMonthData.value = res.data.data
    console.log(res.data)
  } 
}
const getCarbonPlanInfo = async () => {
  let res = await proxy.api.carbonPlan.getCarbonPlanInfo()
  if (res && res.code == 200) {
    originForm.value.targetYear = res.data.target_year
    originForm.value.total = res.data.target_ammount
    yearOptions.value = res.data.year
    year.value = res.data.year[0]
    getCarbonPlan()
  }else {
    originForm.value.targetYear = curYear
    originForm.value.total = 0
  }
}
const editCarbonPlan = async () => {
  let data = {
    user_id: userInfo.value.id,
    year: form.value.targetYear,
    data: form.value.total,
  }
  let res = await proxy.api.carbonPlan.editCarbonPlan(data)
  console.log(res)
  if (res.code == 200) {
    ElMessage({
      type: 'success',
      message: res.message,
    })
  } else {
    ElMessage({
      type: 'error',
      message: res.message,
    })
  }
}

const editCarbonPlanInfo = async () => {
  let res = await proxy.api.carbonPlan.editCarbonPlanInfo(planMonthData.value)
  if (res.code == 200) {
    ElMessage({
      type: 'success',
      message: res.message,
    })
  } else {
    ElMessage({
      type: 'error',
      message: res.message,
    })
  }
}
const saveEdit = () => {
  editable.value = false
  originForm.value = form.value
  originForm.value.targetYear = new Date(form.value.targetYear).getFullYear()
  editCarbonPlan()
  editCarbonPlanInfo()
}
onMounted(() => {
  userInfo.value = JSON.parse(localStorage.getItem('USER_INFO'))
  console.log(userInfo.value)
  getCarbonPlanInfo()
})

const changeYear = () => {
  getCarbonPlan()
}
const formatPlanYearData = () => {
  // targetMonth9: null,
  // actualMonth9: null,
  planYearData.value.forEach((item, key) => {
    item.planData.forEach((p) => {
      if (key == 0) {
        planYears.value.push(p.year)
      }
      item['targetYear' + p.year] = p.targetYearValue
      item['actualYear' + p.year] = p.actualYearValue
    })
  })
}
formatPlanYearData()

const tableRowClassName = ({ row, rowIndex }) => {
  if (rowIndex % 2 == 0) {
    return 'bg-lightgreen'
  } else {
    return ''
  }
}
</script>
<script>
import importDataVue from './components/importData.vue'
import { ElMessage } from 'element-plus'
export default {
  components: {
    importDataVue,
  },
}
</script>
<style lang="scss" scoped>
.part {
  padding: 20px 22px;
  background: #ffffff;
  /* 卡片投影 */
  box-shadow: 0px 0px 8px rgba(63, 133, 107, 0.08);
  border-radius: 6px;

  .part-title {
    font-size: 20px;
    font-weight: 500;
    color: #191d23;
    line-height: 25px;
    padding-bottom: 20px;
  }
  .box {
    .cell {
      padding: 20px;
      width: calc(50% - 10px);
      border: 1px solid #efefee;
      border-radius: 6px;
      .label {
        font-size: 14px;
        line-height: 25px;
        color: #191d23;
      }
      .data {
        font-size: 30px;
        line-height: 40px;
        /* identical to box height */
        display: flex;
        align-items: flex-end;
        padding-top: 13px;
        .green {
          color: #58b17d;
        }
        .yellow {
          color: #ffa149;
        }
        .unit {
          font-size: 14px;
          line-height: 30px;
          margin-left: 6px;
          color: #000000;
          opacity: 0.5;
        }
      }
    }
  }
}
.edit-icon {
  width: 20px;
  height: 20px;
  background: url('@/assets/images/edit-icon.png') no-repeat 0 0/20px 20px;
}
.c-tabs-header {
  display: flex;
  justify-content: flex-end;
  > div {
    text-align: center;
    width: 75px;
    font-weight: 400;
    font-size: 14px;
    line-height: 25px;
    color: #1f4b3f;
    border-bottom: 2px solid #fff;
    &.active {
      border-bottom: 2px solid #1f4b3f;
    }
  }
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
</style>
