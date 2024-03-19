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
import * as echarts from 'echarts';
import VChart, { THEME_KEY } from 'vue-echarts'
import { ref, provide, watch } from 'vue'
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
    data: ['矿石', '金属', '矿石', '矿石', '矿石'],
  },
  yAxis: {
    type: 'value',
    name: '数据',
  },
  legend: {
  },
  series: [
    {
      data: [120, 200, 150, 80, 70, 110, 130],
      type: 'bar',
      barMaxWidth: 21,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#58B17D' },
          { offset: 1, color: 'rgba(145,217,180,0.36)'}
        ]),
      },
    },
  ],
})
</script>
<style lang="scss" scoped>
.chart-wrap {
  height: 320px;
}
</style>
