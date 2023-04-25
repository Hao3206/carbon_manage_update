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
          <el-select v-model="year" class="ml20" placeholder="年份">
            <el-option
              v-for="item in yearOptions"
              :key="item.value"
              :label="item.title"
              :value="item.value"
            />
          </el-select>
        </div>
        <div class="c-tabs-header" v-if="!editable">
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
        <el-button v-else type="primary" @click="openImport">
          <i class="iconfont icon-download mr5 f12"></i>
          批量导入数据
        </el-button>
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
        <el-table-column :label="formatYear + '总计'">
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
                ></el-input>
              </div>
            </template>
          </el-table-column>
          <el-table-column :prop="'actualMonth' + i" label="实际" width="120">
            <template #default="scope">
              <span v-if="!editable">{{ scope.row['actualMonth' + i] }}</span>
              <div v-else>
                <el-input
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
        :data="planMonthData"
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
import { computed, ref } from 'vue'
const editable = ref(false)
let originForm = ref({
  targetYear: 2050,
  total: 4000,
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
const saveEdit = () => {
  editable.value = false
  originForm.value = form.value
  originForm.value.targetYear = new Date(form.value.targetYear).getFullYear()
}
const disDate = (d) => {
  if (d.getFullYear() >2023) {
    return true
  }
  return false
}
let curYear = new Date().getFullYear()
const year = ref([curYear])
const formatYear = ref('')
computed(() => {
  formatYear.value = new Date(year).getFullYear()
})
const yearOptions = []
for (let i = 0; i < 24; i++) {
  let v = curYear--
  yearOptions.unshift({
    value: v,
    title: v,
  })
}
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

const planMonthData = ref([
  {
    id: 1139,
    dataType: 1,
    dataName: '总碳排量',
    unit: 'tCO₂e',
    dataGranularity: 1,
    year: 2000,
    targetMonth1: 545,
    actualMonth1: 604,
    targetMonth2: 545,
    actualMonth2: 604,
    targetMonth3: 545,
    actualMonth3: 604,
    targetMonth4: 545,
    actualMonth4: 604,
    targetMonth5: 545,
    actualMonth5: 604,
    targetMonth6: 545,
    actualMonth6: 604,
    targetMonth7: 545,
    actualMonth7: 604,
    targetMonth8: 545,
    actualMonth8: 604,
    targetMonth9: 545,
    actualMonth9: 604,
    targetMonth10: 545,
    actualMonth10: 604,
    targetMonth11: 545,
    actualMonth11: 604,
    targetMonth12: 545,
    actualMonth12: 604,
    targetYearValue: 6533,
    actualYearValue: 7257.53,
  },
  {
    id: 1140,
    dataType: 2,
    dataName: '碳排配额',
    unit: 'tCO₂e',
    dataGranularity: 1,
    year: 2000,
    targetMonth1: 0,
    actualMonth1: 0,
    targetMonth2: 0,
    actualMonth2: 0,
    targetMonth3: 0,
    actualMonth3: 0,
    targetMonth4: 0,
    actualMonth4: 0,
    targetMonth5: 0,
    actualMonth5: 0,
    targetMonth6: 0,
    actualMonth6: 0,
    targetMonth7: 0,
    actualMonth7: 0,
    targetMonth8: 0,
    actualMonth8: 0,
    targetMonth9: 0,
    actualMonth9: 0,
    targetMonth10: 0,
    actualMonth10: 0,
    targetMonth11: 0,
    actualMonth11: 0,
    targetMonth12: 0,
    actualMonth12: 0,
    targetYearValue: 0,
    actualYearValue: 0,
  },
  {
    id: 1141,
    dataType: 3,
    dataName: '总减碳量',
    unit: 'tCO₂e',
    dataGranularity: 1,
    year: 2000,
    targetMonth1: 25,
    actualMonth1: -35,
    targetMonth2: 25,
    actualMonth2: -35,
    targetMonth3: 25,
    actualMonth3: -35,
    targetMonth4: 25,
    actualMonth4: -35,
    targetMonth5: 25,
    actualMonth5: -35,
    targetMonth6: 25,
    actualMonth6: -35,
    targetMonth7: 25,
    actualMonth7: -35,
    targetMonth8: 25,
    actualMonth8: -35,
    targetMonth9: 25,
    actualMonth9: -35,
    targetMonth10: 25,
    actualMonth10: -35,
    targetMonth11: 25,
    actualMonth11: -35,
    targetMonth12: 25,
    actualMonth12: -35,
    targetYearValue: 300,
    actualYearValue: -424.53,
  },
  {
    id: 1142,
    dataType: 4,
    dataName: '总能源需求',
    unit: '吨标煤',
    dataGranularity: 1,
    year: 2000,
    targetMonth1: 141,
    actualMonth1: 147.5,
    targetMonth2: 141,
    actualMonth2: 147.5,
    targetMonth3: 141,
    actualMonth3: 147.5,
    targetMonth4: 141,
    actualMonth4: 147.5,
    targetMonth5: 141,
    actualMonth5: 147.5,
    targetMonth6: 141,
    actualMonth6: 147.5,
    targetMonth7: 141,
    actualMonth7: 147.5,
    targetMonth8: 141,
    actualMonth8: 147.5,
    targetMonth9: 141,
    actualMonth9: 147.5,
    targetMonth10: 141,
    actualMonth10: 147.5,
    targetMonth11: 141,
    actualMonth11: 147.5,
    targetMonth12: 141,
    actualMonth12: 147.5,
    targetYearValue: 1700,
    actualYearValue: 1770,
  },
  {
    id: 1143,
    dataType: 5,
    dataName: '产量',
    unit: '1-4',
    dataGranularity: 1,
    year: 2000,
    targetMonth1: 500000,
    actualMonth1: 500000,
    targetMonth2: 500000,
    actualMonth2: 500000,
    targetMonth3: 500000,
    actualMonth3: 500000,
    targetMonth4: 500000,
    actualMonth4: 500000,
    targetMonth5: 500000,
    actualMonth5: 500000,
    targetMonth6: 500000,
    actualMonth6: 500000,
    targetMonth7: 500000,
    actualMonth7: 500000,
    targetMonth8: 500000,
    actualMonth8: 500000,
    targetMonth9: 500000,
    actualMonth9: 500000,
    targetMonth10: 500000,
    actualMonth10: 500000,
    targetMonth11: 500000,
    actualMonth11: 500000,
    targetMonth12: 500000,
    actualMonth12: 500000,
    targetYearValue: 6000000,
    actualYearValue: 6000000,
  },
  {
    id: 1144,
    dataType: 6,
    dataName: '营业面积',
    unit: '平方米',
    dataGranularity: 1,
    year: 2000,
    targetMonth1: 58667,
    actualMonth1: 58667,
    targetMonth2: 58667,
    actualMonth2: 58667,
    targetMonth3: 58667,
    actualMonth3: 58667,
    targetMonth4: 58667,
    actualMonth4: 58667,
    targetMonth5: 58667,
    actualMonth5: 58667,
    targetMonth6: 58667,
    actualMonth6: 58667,
    targetMonth7: 58667,
    actualMonth7: 58667,
    targetMonth8: 58667,
    actualMonth8: 58667,
    targetMonth9: 58667,
    actualMonth9: 58667,
    targetMonth10: 58667,
    actualMonth10: 58667,
    targetMonth11: 58667,
    actualMonth11: 58667,
    targetMonth12: 58667,
    actualMonth12: 58667,
    targetYearValue: 58667,
    actualYearValue: 58667,
  },
  {
    id: 1145,
    dataType: 7,
    dataName: '营收/产值',
    unit: '¥10000',
    dataGranularity: 1,
    year: 2000,
    targetMonth1: 12500,
    actualMonth1: 11363,
    targetMonth2: 12500,
    actualMonth2: 11363,
    targetMonth3: 12500,
    actualMonth3: 11363,
    targetMonth4: 12500,
    actualMonth4: 11363,
    targetMonth5: 12500,
    actualMonth5: 11363,
    targetMonth6: 12500,
    actualMonth6: 11363,
    targetMonth7: 12500,
    actualMonth7: 11363,
    targetMonth8: 12500,
    actualMonth8: 11363,
    targetMonth9: 12500,
    actualMonth9: 11363,
    targetMonth10: 12500,
    actualMonth10: 11363,
    targetMonth11: 12500,
    actualMonth11: 11363,
    targetMonth12: 12500,
    actualMonth12: 11363,
    targetYearValue: 150000,
    actualYearValue: 136355,
  },
  {
    id: null,
    dataType: 8,
    dataName: '能耗强度',
    unit: '1',
    dataGranularity: 1,
    year: 2000,
    targetMonth1: 0,
    actualMonth1: 0,
    targetMonth2: 0,
    actualMonth2: 0,
    targetMonth3: 0,
    actualMonth3: 0,
    targetMonth4: 0,
    actualMonth4: 0,
    targetMonth5: 0,
    actualMonth5: 0,
    targetMonth6: 0,
    actualMonth6: 0,
    targetMonth7: 0,
    actualMonth7: 0,
    targetMonth8: 0,
    actualMonth8: 0,
    targetMonth9: 0,
    actualMonth9: 0,
    targetMonth10: 0,
    actualMonth10: 0,
    targetMonth11: 0,
    actualMonth11: 0,
    targetMonth12: 0,
    actualMonth12: 0,
    targetYearValue: 0,
    actualYearValue: 0,
  },
  {
    id: null,
    dataType: 9,
    dataName: '碳排强度',
    unit: '3',
    dataGranularity: 1,
    year: 2000,
    targetMonth1: 50,
    actualMonth1: 53.23,
    targetMonth2: 50,
    actualMonth2: 53.23,
    targetMonth3: 50,
    actualMonth3: 53.23,
    targetMonth4: 50,
    actualMonth4: 53.23,
    targetMonth5: 50,
    actualMonth5: 53.23,
    targetMonth6: 50,
    actualMonth6: 53.23,
    targetMonth7: 50,
    actualMonth7: 53.23,
    targetMonth8: 50,
    actualMonth8: 53.23,
    targetMonth9: 50,
    actualMonth9: 53.23,
    targetMonth10: 50,
    actualMonth10: 53.23,
    targetMonth11: 50,
    actualMonth11: 53.23,
    targetMonth12: 50,
    actualMonth12: 53.23,
    targetYearValue: 50,
    actualYearValue: 53.23,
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
const planYears = ref([])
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
