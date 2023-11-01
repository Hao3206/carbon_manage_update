<template>
  <div class="title-wrap">
    <div class="title">碳排详情</div>
    <!-- <el-select v-model="standard" placeholder="请选择碳盘查标准">
      <el-option
        v-for="item in selectOptions"
        :key="item.value"
        :label="item.title"
        :value="item.value"
      />
    </el-select> -->
    <el-button class="c-button" size="small" round @click="openComposition">
      构成分析<el-icon class="el-icon--right"><ArrowRight /></el-icon>
    </el-button>
  </div>

  <div class="box">
    <div class="filters">
      <div class="subtitle">趋势分析</div>
      <div>
        <el-select v-model="total" placeholder="碳排总量">
          <el-option
            v-for="item in selectOptions2"
            :key="item.value"
            :label="item.title"
            :value="item.value"
          />
        </el-select>
        <el-select v-model="year" class="ml20" placeholder="年份">
          <el-option
            v-for="item in yearOptions"
            :key="item.value"
            :label="item.title"
            :value="item.value"
          />
        </el-select>
      </div>
    </div>
    <div style="height: 400px">
      <v-chart ref="mychart" class="chart" :option="option" autoresize />
    </div>
  </div>
  <compositionAnalysisVue
    :show="showCom"
    @close="closeCom"
  ></compositionAnalysisVue>
</template>

<script setup>
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import * as echarts from 'echarts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
} from 'echarts/components'
import VChart, { THEME_KEY } from 'vue-echarts'
import { ref, provide } from 'vue'

// /**数据 */
// const standard = ref(1)
// const selectOptions = [
//   { value: 1, title: 'ISO14064-1:2018' },
//   { value: 2, title: '纳入全国碳交易边界的核算标准' },
//   { value: 3, title: '企业温室气体排放核算方法与报告指南' },
//   { value: 4, title: '核算指南(北京)' },
//   { value: 5, title: '《温室气体核算体系》(GHG Protocol)' },
// ]

const total = ref(1)
const selectOptions2 = [
  { value: 1, title: '碳排总量(tCO₂e)' },
  { value: 2, title: '单位产值/营收排放强度(tCO2e/￥10000)' },
  { value: 3, title: '单位营业面积排放强度(kgCO2e/m)' },
  { value: 4, title: '单位产量排放强度(kgCO2e/kg)' },
]

let curYear = new Date().getFullYear()
const year = ref([curYear - 1])
const yearOptions = []
for (let i = 0; i < 15; i++) {
  let v = curYear--
  yearOptions.push({
    value: v,
    title: v,
  })
}

const showCom = ref(false)
const openComposition = () => {
  showCom.value = true
}
const closeCom = () => {
  showCom.value = false
}

/*图表*/
use([
  CanvasRenderer,
  LineChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
])

provide(THEME_KEY, 'light')

const option = ref({
  tooltip: {
    trigger: 'axis',
  },
  smooth: true,
  grid: {
    left: '3%',
    right: '4%',
    bottom: '13%',
    containLabel: true,
  },
  xAxis: {
    type: 'category',
    data: [
      '一月',
      '二月',
      '三月',
      '四月',
      '五月',
      '六月',
      '七月',
      '八月',
      '九月',
      '十月',
      '十一月',
      '十二月',
    ],
  },
  yAxis: {
    type: 'value',
    name: '趋势分析',
  },
  legend: {
    left: '40%',
    top: '92%',
    data: ['2022实际值', '2022计划值'],
  },
  series: [
    {
      name: '2022实际值',
      type: 'line',
      stack: 'Total',
      data: [120, 132, 101, 134, 90, 230, 210, 101, 134, 90, 230, 210],
      color: ['#5BBB7B', '#6A89FA'],
      smooth: true,
      areaStyle: {
        opacity: 0.8,
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: 'rgba(91, 187, 123, 0.2)',
          },
          {
            offset: 1,
            color: 'rgba(255, 255, 255, 0)',
          },
        ]),
      },
    },
    {
      name: '2022计划值',
      type: 'line',
      stack: 'Total',
      data: [220, 182, 191, 234, 290, 330, 310, 220, 182, 191, 234, 290],
      smooth: true,
      areaStyle: {
        opacity: 0.8,
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: 'rgba(106, 137, 250, 0.2)',
          },
          {
            offset: 1,
            color: 'rgba(255, 255, 255, 0)',
          },
        ]),
      },
    },
  ],
})
</script>
<script>
import compositionAnalysisVue from './composition-analysis.vue'
export default {
  components: {
    compositionAnalysisVue,
  },
}
</script>
<style lang="scss" scoped>
.title-wrap {
  display: flex;
  padding: 20px;
  align-items: center;
  .title {
    padding-right: 25px;
    font-size: 20px;
    font-weight: 500;
    color: #191d23;
    line-height: 25px;
  }
}
.c-button {
  background: linear-gradient(
    90deg,
    #5bbb7b -5.58%,
    rgba(136, 223, 176, 0) 129.88%
  );
  color: #1f4b3f;
  border: none;
  margin-left: 20px;
}
.chart {
  height: 100%;
}
.box {
  border: 1px solid #efefef;
  border-radius: 8px;
  .filters {
    padding: 27px 20px 0;
    display: flex;
    justify-content: space-between;
  }
}
</style>
