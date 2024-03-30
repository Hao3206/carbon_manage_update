<template>
  <div class="chart-wrap">
    <v-chart class="chart" :option="options" autoresize />
  </div>
</template>
<script setup>
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
} from 'echarts/components'
import * as echarts from 'echarts'
import VChart, { THEME_KEY } from 'vue-echarts'
import { ref, provide, watch, defineProps } from 'vue'
const props = defineProps({
  chartData: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
/*图表*/
use([
  CanvasRenderer,
  BarChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
])
provide(THEME_KEY, 'light')
const label = {
  show: true,
  // formatter: '{a}: {c}',
  // borderWidth: 0.5,
  // borderColor: '#E3E6EB',
  // shadowBlur: 5,
  // shadowOffsetX: 1,
  // shadowOffsetY: 1,
  // shadowColor: 'rgba(118,118,118,0.8)',
  // position: 'right',
  // padding: 10,
  // backgroundColor: '#fff',
  // borderRadius: 2,
}
// 图表数据样例
// const charData = {
//   catData: ['RE5012005030', 'RE5012005001', 'RE5A08005001'],
//   data: [
//     [55.664, 36.927, 24.365],
//     [6.371, 10.996, 7.349],
//     [6.371, 10.996, 7.349],
//   ],
// }
const options = ref({})

watch(
  () => props.chartData,
  (value) => {
    // format数据
    options.value = {

  tooltip: {
    trigger: 'axis',
  },
  smooth: true,
  grid: {
    left: '3%',
    right: '4%',
    bottom: '0%',
    containLabel: true,
  },
  xAxis: {
    type: 'category',
    data: ['RE5012005030', 'RE5012005001', 'RE5A08005001'],
  },
  yAxis: {
    type: 'value',
    name: '按环节',
  },
  legend: {},
  series: [
    {
      name: '原材料获取',
      type: 'bar',
      stack: 'total',
      barWidth: 21,
      itemStyle: {
        color: '#388E5C',
      },
      label,
      emphasis: {
        focus: 'series',
      },
      data: [55.664, 36.927, 24.365],
    },
    {
      name: '零件制造',
      type: 'bar',
      stack: 'total',
      barWidth: 21,
      itemStyle: {
        color: '#51BE7E',
      },
      label,
      emphasis: {
        focus: 'series',
      },
      data: [6.371, 10.996, 7.349],
    },
    {
      name: '运输',
      type: 'bar',
      stack: 'total',
      barWidth: 21,
      itemStyle: {
        color: '#6ADA98',
      },
      label,
      emphasis: {
        focus: 'series',
      },
      data: props.chartData && props.chartData.catData ? props.chartData.catData : [],
    },
    {
      name: '产品生产',
      type: 'bar',
      stack: 'total',
      barWidth: 21,
      itemStyle: {
        borderRadius: [10, 10, 0, 0],
        color: '#A8EEC5',
      },
      label,
      emphasis: {
        focus: 'series',
      },
      data: props.chartData && props.chartData.data ? props.chartData.data:[],
    },
  ],
    }
  },
  { immediate: true, deep: true }
)
</script>
<style lang="scss" scoped>
.chart-wrap {
  height: 340px;
}
</style>
