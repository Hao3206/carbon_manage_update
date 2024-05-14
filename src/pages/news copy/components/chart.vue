<template>
  <div class="flex-bt p20">
    <div class="flex-l lhx30">
      <div class="mr20">全国碳市场</div>
      <el-select class="w80 mr20" v-model="filters.day" @change="setTimeByDay">
        <el-option :value="10" label="10天"></el-option>
        <el-option :value="30" label="一月"></el-option>
      </el-select>
      <div class="w300">
        <el-date-picker
          class="mr20"
          v-model="filters.time"
          type="datetimerange"
          :shortcuts="shortcuts"
          range-separator="-"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          @change="changeDate"
        />
      </div>
    </div>
  </div>
  <div style="height: 460px">
    <v-chart ref="mychart" class="chart" :option="option" autoresize />
  </div>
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
import { ref, provide, getCurrentInstance } from 'vue'
import dates from '@/utils/dates.js'
const { proxy } = getCurrentInstance()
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
let xData = ref([])
let seriesData = ref([])
const option = ref({
  tooltip: {
    formatter: '{a}:<br>{c}/吨',
    trigger: 'axis',
  },
  toolbox: {
    show: true,
    feature: {
      // dataZoom: {
      //   yAxisIndex: 'none',
      // },
      // dataView: { readOnly: false },
      magicType: { type: ['line', 'bar'] },
      // restore: {},
      saveAsImage: {},
    },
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
    data: xData,
  },
  yAxis: {
    type: 'value',
    name: '',
  },
  legend: {
    left: '40%',
    top: '92%',
    data: ['成交价'],
  },
  series: [
    {
      name: '成交价',
      type: 'line',
      stack: 'Total',
      data: seriesData,
      color: ['#5BBB7B', '#6A89FA'],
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
  ],
})
const filters = ref({
  day: 10,
  time: [],
})
const shortcuts = ref([
  {
    text: 'Last week',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
      return [start, end]
    },
  },
  {
    text: 'Last month',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
      return [start, end]
    },
  },
  {
    text: 'Last 3 months',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
      return [start, end]
    },
  },
])
const getHistoryData = async (start_date, end_date) => {
  let res = await proxy.api.news.getHistoryData(start_date, end_date)
  if (res && res.code == 200) {
    if (Object.prototype.toString.call(res.data) == '[object Array]') {
      res.data.forEach((it) => {
        xData.value.push(it.date)
        seriesData.value.push(it.averagePrice)
      })
    }
  }
}
const changeDate = (v) => {
  let isV = v && v.length > 0
  let start_date = isV ? dates.formatDate(v[0], 'yyyy-MM-dd') : '',
    end_date = isV ? dates.formatDate(v[1], 'yyyy-MM-dd') : ''
  getHistoryData(start_date, end_date)
}
changeDate(null)
const setTimeByDay = (d = 10) => {
  const start = new Date()
  start.setTime(start.getTime() - 3600 * 1000 * 24 * d)
  filters.value.time = [start, new Date()]
  changeDate(filters.value.time)
}
setTimeByDay()
</script>
