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
const props = defineProps({
  chartData: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

// 图表数据样例
// const charData = {
//   catData: ['RE5012005030', 'RE5012005001', 'RE5A08005001'],
//   data: [55.664, 36.927, 24.365],
//
// }
const options = ref({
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
    data: [
      '铝',
      '锌合金',
      '尼龙',
      'PVC',
      '不锈钢304',
      'PE',
      '瓦楞纸',
      'ABS',
      'PP',
      '铜版纸',
      '钢',
      '玻璃',
    ],
  },
  yAxis: {
    type: 'value',
    name: '数据',
  },
  legend: {},
  series: [
    {
      data: [
        41.7468, 0.90216, 0.61267, 10.0152, 0.23601, 0.41108, 4.5223, 0.37724,
        0.00845, 0.50022, 0.04829, 57.57502,
      ],
      type: 'bar',
      barMaxWidth: 21,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#58B17D' },
          { offset: 1, color: 'rgba(145,217,180,0.36)' },
        ]),
      },
    },
  ],
})
watch(
  () => props.chartData,
  (value) => {
    // format数据
  },
  { immediate: true, deep: true }
)
</script>
<style lang="scss" scoped>
.chart-wrap {
  height: 320px;
}
</style>
