<template>
  <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
    <el-tab-pane label="总量" name="tab1">
      <div class="box">
        <div class="title2">
          <img src="~@/assets/images/icon-pie.png" alt="" />
          碳排总量<span class="unit">tCO₂e</span>
        </div>
        <div class="flex-bt pb20">
          <div class="con">
            {{
              origionData.pie_data.length > 1
                ? origionData.pie_data[0].summary
                : "-"
            }}<span class="unit"></span>
          </div>
          <!-- <div class="compare pt20">
            上年<span class="ml10">{{
              origionData.pie_data.length > 1
                ? origionData.pie_data[0].lastyear
                : "-"
            }}</span>
            <span
              class="ml20 c-tag"
              :class="
                origionData.pie_data.length > 1 &&
                origionData.pie_data[0].comparsion < 0
                  ? 'down'
                  : ''
              "
              >{{
                origionData.pie_data.length > 1
                  ? origionData.pie_data[0].comparsion
                  : "-"
              }}%</span
            >
          </div> -->
        </div>
        <div class="chart-wrap">
          <v-chart class="chart" :option="options[0]" autoresize />
        </div>
      </div>
    </el-tab-pane>
    <el-tab-pane label="范围一" name="tab2">
      <div class="box">
        <div class="title2">
          <img src="~@/assets/images/icon-pie.png" alt="" />
          碳排总量<span class="unit">tCO₂e</span>
        </div>
        <div class="flex-bt pb20">
          <div class="con">
            {{
              origionData.pie_data.length > 1
                ? origionData.pie_data[1].summary
                : "-"
            }}<span class="unit"></span>
          </div>
          <div class="compare pt20">
            上年<span class="ml10">{{
              origionData.pie_data.length > 1
                ? origionData.pie_data[1].lastyear
                : "-"
            }}</span>
            <span
              class="ml20 c-tag"
              :class="
                origionData.pie_data.length > 1 &&
                origionData.pie_data[1].comparsion < 0
                  ? 'down'
                  : ''
              "
              >{{
                origionData.pie_data.length > 1
                  ? origionData.pie_data[1].comparsion
                  : "-"
              }}%</span
            >
          </div>
        </div>
        <div class="chart-wrap">
          <v-chart class="chart" :option="options[1]" autoresize />
        </div>
      </div>
    </el-tab-pane>
    <el-tab-pane label="范围二" name="tab3">
      <div class="box">
        <div class="title2">
          <img src="~@/assets/images/icon-pie.png" alt="" />
          碳排总量<span class="unit">tCO₂e</span>
        </div>
        <div class="flex-bt pb20">
          <div class="con">
            {{
              origionData.pie_data.length > 1
                ? origionData.pie_data[2].summary
                : "-"
            }}<span class="unit"></span>
          </div>
          <div class="compare pt20">
            上年<span class="ml10">{{
              origionData.pie_data.length > 1
                ? origionData.pie_data[2].lastyear
                : "-"
            }}</span>
            <span
              class="ml20 c-tag"
              :class="
                origionData.pie_data.length > 1 &&
                origionData.pie_data[2].comparsion < 0
                  ? 'down'
                  : ''
              "
              >{{
                origionData.pie_data.length > 1
                  ? origionData.pie_data[2].comparsion
                  : "-"
              }}%</span
            >
          </div>
        </div>
        <div class="chart-wrap">
          <v-chart class="chart" :option="options[2]" autoresize />
        </div>
      </div>
    </el-tab-pane>
    <el-tab-pane label="范围三" name="tab4">
      <div class="box">
        <div class="title2">
          <img src="~@/assets/images/icon-pie.png" alt="" />
          碳排总量<span class="unit">tCO₂e</span>
        </div>
        <div class="flex-bt pb20">
          <div class="con">
            {{
              origionData.pie_data.length > 1
                ? origionData.pie_data[3].summary
                : "-"
            }}<span class="unit"></span>
          </div>
          <div class="compare pt20">
            上年<span class="ml10">{{
              origionData.pie_data.length > 1
                ? origionData.pie_data[3].lastyear
                : "-"
            }}</span>
            <span
              class="ml20 c-tag"
              :class="
                origionData.pie_data.length > 1 &&
                origionData.pie_data[3].comparsion < 0
                  ? 'down'
                  : ''
              "
              >{{
                origionData.pie_data.length > 1
                  ? origionData.pie_data[3].comparsion
                  : "-"
              }}%</span
            >
          </div>
        </div>
        <div class="chart-wrap">
          <v-chart class="chart" :option="options[3]" autoresize />
        </div>
      </div>
    </el-tab-pane>
  </el-tabs>
</template>

<script setup>
import { use } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { PieChart } from "echarts/charts";
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
} from "echarts/components";
import VChart, { THEME_KEY } from "vue-echarts";
import { ref, provide, watch } from "vue";

const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {};
    },
  },
});
use([
  CanvasRenderer,
  PieChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
]);

provide(THEME_KEY, "light");

// 数据
const activeName = ref("tab1");

const handleClick = (tabName) => {
  console.log(tabName);
};

// 图表
const origionData = ref({
  pie_data: [],
});
const options = ref([]);
watch(
  () => props.data,
  (v) => {
    if (v) {
      origionData.value = JSON.parse(JSON.stringify(v));
      if (
        Object.prototype.toString.call(origionData.value.pie_data) ==
          "[object Array]" &&
        origionData.value.pie_data.length > 0
      ) {
        origionData.value.pie_data.forEach((op) => {
          let option = {
            tooltip: {
              trigger: "item",
              formatter: "{a} <br/>{b} : {c} ({d}%)",
            },
            legend: {
              orient: "vertical",
              left: "60%",
              top: "center",
              data: [],
            },
            series: [],
          };
          if (Object.prototype.toString.call(op.details) == "[object Array]") {
            let legendData = [];
            op.details.forEach((it) => {
              legendData.push(it.name);
            });
            option.legend.data = legendData;
            let series = {
              name: op.name,
              label: {
                show: false,
              },
              type: "pie",
              radius: ["40%", "80%"],
              center: ["27%", "50%"],
              data: op.details,
              emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: "rgba(0, 0, 0, 0.5)",
                },
              },
            };
            option.series = series;
            options.value.push(option);
          }
        });
      }
    }
  }
);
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
.c-tag.down {
  color: #ea6b6b !important;
  background: rgba(234, 107, 107, 0.15) url(@/assets/images/icon-down.png)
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
