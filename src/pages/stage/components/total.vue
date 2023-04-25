<template>
  <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
    <el-tab-pane label="总量" name="tab1">
      <div class="box">
        <div class="title2">
          <img src="~@/assets/images/icon-pie.png" alt="" />
          碳排总量<span class="unit">tCO₂e</span>
        </div>
        <div class="flex-bt pb20">
          <div class="con">7257.53<span class="unit"></span></div>
          <div class="compare pt20">
            上年<span class="ml10">6833</span>
            <span class="ml20 c-tag">5.85%</span>
          </div>
        </div>
        <div class="chart-wrap">
          <v-chart class="chart" :option="option1" autoresize />
        </div>
      </div>
    </el-tab-pane>
    <el-tab-pane label="范围一" name="tab2">
      <div class="box">
        <div class="title2">
          <img src="~@/assets/images/icon-pie.png" alt="" />
          碳排总量<span class="unit">/tCO₂e</span>
        </div>
        <div class="flex-bt pb20">
          <div class="con">3.28<span class="unit">千万</span></div>
          <div class="compare pt20">
            上年<span class="ml10">40</span>
            <span class="ml20 c-tag">20%</span>
          </div>
        </div>
        <div class="chart-wrap">
          <v-chart class="chart" :option="option2" autoresize />
        </div>
      </div>
    </el-tab-pane>
    <el-tab-pane label="范围二" name="tab3">
      <div class="box">
        <div class="title2">
          <img src="~@/assets/images/icon-pie.png" alt="" />
          碳排总量<span class="unit">/tCO₂e</span>
        </div>
        <div class="flex-bt pb20">
          <div class="con">6.28<span class="unit">千万</span></div>
          <div class="compare pt20">
            上年<span class="ml10">40</span>
            <span class="ml20 c-tag">20%</span>
          </div>
        </div>
        <div class="chart-wrap">
          <v-chart class="chart" :option="option3" autoresize />
        </div>
      </div>
    </el-tab-pane>
    <el-tab-pane label="范围三" name="tab4">
      <div class="box">
        <div class="title2">
          <img src="~@/assets/images/icon-pie.png" alt="" />
          碳排总量<span class="unit">/tCO₂e</span>
        </div>
        <div class="flex-bt pb20">
          <div class="con">2.28<span class="unit">千万</span></div>
          <div class="compare pt20">
            上年<span class="ml10">40</span>
            <span class="ml20 c-tag">20%</span>
          </div>
        </div>
        <div class="chart-wrap">
          <v-chart class="chart" :option="option4" autoresize />
        </div>
      </div>
    </el-tab-pane>
  </el-tabs>
</template>

<script setup>
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
} from 'echarts/components'
import VChart, { THEME_KEY } from 'vue-echarts'
import { ref, provide } from 'vue'

use([
  CanvasRenderer,
  PieChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
])

provide(THEME_KEY, 'light')

// 数据
const activeName = ref('tab1')

const handleClick = (tabName) => {
  console.log(tabName)
}

// 图表
const option1 = ref({
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b} : {c} ({d}%)',
  },
  legend: {
    orient: 'vertical',
    left: '60%',
    top: 'center',
    data: ['范围一', '范围二', '范围三'],
  },
  series: [
    {
      name: 'Traffic Sources',
      label: {
        show: false,
      },
      type: 'pie',
      roseType: 'radius',
      radius: ['40%', '80%'],
      center: ['25%', '50%'],
      data: [
        { value: 335, name: '范围一' },
        { value: 310, name: '范围二' },
        { value: 234, name: '范围三' },
        
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
    },
  ],
})

const option2 = ref({
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b} : {c} ({d}%)',
  },
  legend: {
    orient: 'vertical',
    left: '60%',
    top: 'center',
    data: ['Direct', 'Email', 'Ad Networks', 'Video Ads', 'Search Engines'],
  },
  series: [
    {
      name: 'Traffic Sources',
      label: {
        show: false,
      },
      type: 'pie',
      roseType: 'radius',
      radius: ['40%', '80%'],
      center: ['25%', '50%'],
      data: [
        { value: 335, name: 'Direct' },
        { value: 310, name: 'Email' },
        { value: 234, name: 'Ad Networks' },
        { value: 135, name: 'Video Ads' },
        { value: 148, name: 'Search Engines' },
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
    },
  ],
})

const option3 = ref({
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b} : {c} ({d}%)',
  },
  legend: {
    orient: 'vertical',
    left: '60%',
    top: 'center',
    data: ['Direct', 'Email', 'Ad Networks', 'Video Ads', 'Search Engines'],
  },
  series: [
    {
      name: 'Traffic Sources',
      label: {
        show: false,
      },
      type: 'pie',
      roseType: 'radius',
      radius: ['40%', '80%'],
      center: ['25%', '50%'],
      data: [
        { value: 335, name: 'Direct' },
        { value: 310, name: 'Email' },
        { value: 234, name: 'Ad Networks' },
        { value: 135, name: 'Video Ads' },
        { value: 148, name: 'Search Engines' },
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
    },
  ],
})

const option4 = ref({
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b} : {c} ({d}%)',
  },
  legend: {
    orient: 'vertical',
    left: '60%',
    top: 'center',
    data: ['Direct', 'Email', 'Ad Networks', 'Video Ads', 'Search Engines'],
  },
  series: [
    {
      name: 'Traffic Sources',
      label: {
        show: false,
      },
      type: 'pie',
      roseType: 'radius',
      radius: ['40%', '80%'],
      center: ['25%', '50%'],
      data: [
        { value: 335, name: 'Direct' },
        { value: 310, name: 'Email' },
        { value: 234, name: 'Ad Networks' },
        { value: 135, name: 'Video Ads' },
        { value: 148, name: 'Search Engines' },
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
    },
  ],
})
</script>

<style scoped>
.chart-wrap {
  padding-top: 20px;
  border-top: 1px solid #efefef;
  height: 300px;
}
.chart {
  height: 100%;
}
.box {
  border: 1px solid #efefef;
  border-radius: 8px;
  padding: 20px;
  margin-top: 20px;
}
.c-tag {
  width: 52px;
  line-height: 24px;
  padding: 0 5px 0 20px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 500;
  color: #5bbb7b;
  background: rgba(91, 187, 123, 0.15) url(@/assets/images/icon-up.png)
    no-repeat 5px 40%/14px 14px;
}
:deep().el-tabs__nav-scroll{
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
  color: rgba(128, 128, 128, 0.8);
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
