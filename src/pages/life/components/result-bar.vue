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
  detailData: {
    type: Object,
    default: () => {
      return {}
    },
  },
  curIndex: {
    type: [String, Number],
    default: -1,
  },
})

// 图表数据样例
// const charData = {
//   catData: ['RE5012005030', 'RE5012005001', 'RE5A08005001'],
//   data: [55.664, 36.927, 24.365],
//
// }
const options = ref({})
watch(
  () => props.curIndex,
  (value) => {
    let chartData
    if (value == -1) {
      chartData = {}
    } else {
      chartData = props.detailData['chartData'+(value+1)]
    }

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
        data: chartData.catData ? chartData.catData : [],
      },
      yAxis: {
        type: 'value',
        name: '数据',
      },
      legend: {},
      series: [
        {
          data: chartData.data ? chartData.data : [],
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
    }
  },
  { immediate: true, deep: true }
)
</script>
<style lang="scss" scoped>
.chart-wrap {
  height: 320px;
}
</style>
