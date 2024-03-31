<template>
  <div class="box">
    <div class="left">
      <div class="title2">
        <div>
          <img src="~@/assets/images/icon-pie.png" alt="" /> 碳排指标<span
            class="unit"
            >tCO₂e</span
          >
        </div>
        <span class="unit" @click="jumpToPlan">查看目标设定</span>
      </div>
      <div class="chart-wrap">
        <v-chart class="chart" :option="option" autoresize />
      </div>
    </div>
    <div class="right">
      <img src="" alt="" />
    </div>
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
} from 'echarts/components'
import VChart, { THEME_KEY } from 'vue-echarts'
import { ref, provide, defineProps, watch } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

use([
  CanvasRenderer,
  BarChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
])
const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

provide(THEME_KEY, 'light')
const origionData = ref({})
// 图表
const option = ref({
  tooltip: {
    formatter: '{a} : {c}',
  },
  legend: {
    icon: 'circle',
    orient: 'vertical',
    left: '70%',
    itemGap: 26,
    itemHeight: 8,
    itemWidth: 8,
    data: [],
  },
  grid: {
    top: '3%',
    left: '3%',
    right: '40%',
    bottom: '3%',
    containLabel: true,
  },
  xAxis: {
    type: 'value',
    boundaryGap: [0, 0.01],
    axisLine: {
      show: false,
    },
    splitLine: {
      show: false, //去掉网格线
    },
    show: false,
  },
  yAxis: {
    type: 'category',
    data: [],
    axisLine: {
      show: false,
    },
  },
  series: [],
})
watch(
  () => props.data,
  (v) => {
    if (v) {
      origionData.value = JSON.parse(JSON.stringify(v))
      let legendData = []
      origionData.value.forEach((it) => {
        legendData.push(it.title_display)
        option.value.legend.data = legendData
        option.value.series.push({
          name: it.title_display,
          type: 'bar',
          data: [it.value],
          barWidth: 28,
          label: {
            formatter: '{c}',
            show: true, //开启显示
            position: 'right', //在上方显示
            textStyle: {
              //数值样式
              color: '#191D23',
              fontSize: 12,
            },
          },
          itemStyle: {
            // 柱形图圆角，鼠标移上去效果，如果只是一个数字则说明四个参数全部设置为那么多
            normal: {
              // 柱形图圆角，初始化效果
              barBorderRadius: [0, 6, 6, 0],
            },
          },
        })
      })
    }
  }
)
const jumpToPlan = () => {
  router.push({
    path: '/carbon-plan',
  })
}
</script>

<style scoped lang="scss">
.chart-wrap {
  padding-top: 20px;
  border-top: 1px solid #efefef;
  height: 180px;
}
.chart {
  height: 100%;
}
.box {
  flex: 1 0 0;
  height: 261px;
  border: 1px solid #efefef;
  border-radius: 8px;
  padding: 20px;
  background: #fff;
  display: flex;
  .left {
    flex: 69% 0 0;
    height: 261px;
  }
  .right {
    flex: 1 0 0;
    img {
      width: 258px;
      height: 204px;
      border-radius: 6px 6px 6px 6px;
      border: 1px solid #efefef;
    }
  }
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
:deep().el-tabs__nav-scroll {
  display: flex;
  justify-content: flex-end;
}
:deep().el-tabs__nav-wrap::after {
  display: none;
}
:deep().el-tabs__header {
  padding-top: 15px;
  margin: 0;
}
.title2 {
  position: relative;
  padding-bottom: 12px;
  font-size: 14px;
  font-weight: 500;
  color: #191d23;
  line-height: 32px;
  padding-left: 50px;
  display: flex;
  justify-content: space-between;
}
.con {
  font-weight: 600;
  font-size: 40px;
  line-height: 54px;
  color: #191d23;
}
.compare {
  padding-top: 10px;
  font-size: 14px;
  line-height: 25px;
  color: #808080;
}
.compare span {
  color: #474c54;
}
.con .unit {
  padding-left: 17px;
  color: #808080;
  font-size: 12px;
  font-weight: 400;
  line-height: 1;
}
.title2 .unit {
  font-size: 12px;
  line-height: 25px;
  color: #1f4b3f;
  padding-left: 10px;
}
.title2 img {
  width: 32px;
  height: 32px;
  position: absolute;
  left: 0;
  top: 0;
}
</style>
