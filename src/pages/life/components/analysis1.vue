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
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  },
  yAxis: {
    type: 'value',
    name: '按环节',
  },
  legend: {},
  series: [
    {
      name: '运输/通勤',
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
      data: [320, 302, 301, 334, 390, 330, 320],
    },
    {
      name: '废气',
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
      data: [120, 132, 101, 134, 90, 230, 210],
    },
    {
      name: '材料',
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
      data: [220, 182, 191, 234, 290, 330, 310],
    },
    {
      name: '原料获取',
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
      data: [150, 212, 201, 154, 190, 330, 410],
    },
  ],
})
</script>
<style lang="scss" scoped>
.chart-wrap {
  height: 340px;
}
</style>
