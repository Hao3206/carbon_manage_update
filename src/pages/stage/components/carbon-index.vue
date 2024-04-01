<template>
  <div class="box">
    <div style="width: 100%">
      <el-carousel
        trigger="click"
        height="231px"
        :autoplay="true"
        interval="5000"
      >
        <el-carousel-item v-for="(p, index) in data" :key="index">
          <div class="flex-bt">
            <div class="left">
              <div class="title2">
                <div>{{p.name}}</div>
                <span class="unit"
                  ><i class="data">{{ p.total_carbon_emission }}</i
                  >{{ p.unit }}</span
                >
              </div>
              <div class="bound">
                核算边界：<span>{{ p.accounting_boundary }}</span>
              </div>
              <div class="chart-wrap">
                <v-chart
                  class="chart"
                  v-if="options.length > 0"
                  :option="options[index]"
                  autoresize
                />
              </div>
            </div>
            <div class="right">
              <img :src="p.image_url" alt="" />
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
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
// 图表
const options = ref([])
watch(
  () => props.data,
  (arr) => {
    console.log(
      arr,
      'qqqqq',
      Object.prototype.toString.call(arr) == '[object Array]'
    )
    if (Object.prototype.toString.call(arr) == '[object Array]') {
      arr.forEach((v) => {
        let option = {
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
            left: '0%',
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
        }
        let legendData = []
        v.stages.forEach((it) => {
          console.log('vvvvv', it)

          legendData.push(it.stage_name)
          option.legend.data = legendData
          option.series.push({
            name: it.stage_name,
            type: 'bar',
            data: [it.carbon_emission],
            barWidth: 20,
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
        options.value.push(option)
      })
      console.log('9999999999999999999', options.value)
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
  height: 140px;
}
.chart {
  height: 100%;
}
.box {
  flex: 1 0 0;
  height: 261px;
  border-radius: 8px;
  padding: 20px 20px 0;
  background: #fff;
  display: flex;
  .left {
    flex: 66% 0 0;
    height: 261px;
  }
  .right {
    width: 258px;
    height: 204px;
    overflow: hidden;
    margin-top: 10px;
    border-radius: 6px 6px 6px 6px;
    border: 1px solid #efefef;
    img {
      width: 258px;
      height: 204px;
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
  display: flex;
  justify-content: space-between;
  position: relative;
  padding-bottom: 12px;
  font-size: 20px;
  font-weight: 500;
  color: #191d23;
  line-height: 32px;
  display: flex;
  padding-right: 20px;
  .data {
    font-weight: 600;
    font-size: 22px;
    color: #191d23;
  }
  .unit {
    font-size: 12px;
    line-height: 25px;
    color: rgba(128, 128, 128, 0.8);
    padding-left: 10px;
  }
  img {
    width: 32px;
    height: 32px;
    position: absolute;
    left: 0;
    top: 0;
  }
}
.con {
  font-weight: 600;
  font-size: 40px;
  line-height: 54px;
  color: #191d23;
  .unit {
    padding-left: 17px;
    color: #808080;
    font-size: 12px;
    font-weight: 400;
    line-height: 1;
  }
}
.compare {
  padding-top: 10px;
  font-size: 14px;
  line-height: 25px;
  color: #808080;
  span {
    color: #474c54;
  }
}

.bound {
  font-weight: 400;
  font-size: 14px;
  color: #191d23;
  padding-top: 20px;
  span {
    font-weight: 400;
    font-size: 14px;
    color: rgba(128, 128, 128, 0.8);
  }
}
:deep().el-carousel__button{
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #58B17D;
}
:deep().el-carousel__indicators{
    bottom: -10px;
}
</style>
