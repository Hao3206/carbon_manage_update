<template>
  <div>
    <div class="c-page-title">行业资讯</div>
    <div class="c-card">
      <a class="more" href="javascript:;">查看更多</a>
      <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
        <el-tab-pane label="公司动态" name="first">
          <div class="list">
            <div class="c-pic">
              <img src="~@/assets/images/pic.png" alt="" />
            </div>
            <ul>
              <li>
                <a href="javascript:;">
                  <div class="title">
                    <span class="point">· </span>
                    包装碳中和，碳阻迹携手生态伙伴将绿色包装进行到底
                  </div>
                  <div class="time">2023-04</div>
                </a>
              </li>
              <li>
                <a href="javascript:;">
                  <div class="title">
                    <span class="point">· </span>
                    国资委印发《中央企业节约能源与生态环境保护监督管理办法》--央企采取有力措施控制碳排放...
                  </div>
                  <div class="time">2023-04</div>
                </a>
              </li>
              <li>
                <a href="javascript:;">
                  <div class="title">
                    <span class="point">· </span>
                    碳排放管理员、碳汇计量评估师等纳入职业分类大典
                  </div>
                  <div class="time">2023-04</div>
                </a>
              </li>
              <li>
                <a href="javascript:;">
                  <div class="title">
                    <span class="point">· </span>
                    包装碳中和，碳阻迹携手生态伙伴将绿色包装进行到底
                  </div>
                  <div class="time">2023-04</div>
                </a>
              </li>
              <!-- <li><a href="javascript:;"></a></li> 
                <li><a href="javascript:;"></a></li>
                <li><a href="javascript:;"></a></li>
                <li><a href="javascript:;"></a></li>
                <li><a href="javascript:;"></a></li> -->
            </ul>
          </div>
        </el-tab-pane>
        <el-tab-pane label="行业动态" name="second">无数据</el-tab-pane>
        <el-tab-pane label="原创干货" name="third">无数据</el-tab-pane>
        <el-tab-pane label="政策解读" name="fourth">无数据</el-tab-pane>
      </el-tabs>
    </div>
    <div class="c-card mt20">
      <div class="c-card-title pb20">碳价行情</div>
      <div class="flex-bt">
        <div class="cell">
          <div class="flex-bt p20">
            <div class="flex-l lhx30">
              <div class="mr20">全国碳市场</div>
              <el-select class="w80 mr20" v-model="filters.day">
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
                />
              </div>
            </div>
            <!-- <div class="flex-l">
              <el-button>
                <i class="icon-download iconfont"></i>
              </el-button>
              <el-button>
                <i class="icon-line-chart iconfont"></i>
              </el-button>
              <el-button>
                <i class="icon-bar-chart iconfont"></i>
              </el-button>
              <el-button>
                <i class="icon-refresh iconfont"></i>
              </el-button>
            </div> -->
          </div>
          <chartVue></chartVue>
        </div>
        <div class="cell p20">
          <div class="flex-bt">
            <div>2022-12-09配额成交情况</div>
            <div class="f12">收起成交情况</div>
          </div>
          <div class="box">
            <div class="box-title">大宗交易</div>
            <div class="c-table-list">
              <div>
                <div class="label">成交量</div>
                <div class="value">200000 吨</div>
              </div>
              <div>
                <div class="label">成交额</div>
                <div class="value">11700000 元</div>
              </div>
              <div>
                <div class="label">成交均价</div>
                <div class="value">58.50 元/吨</div>
              </div>
            </div>
          </div>
          <div class="box">
            <div class="box-title">挂牌交易</div>
            <div class="c-table-list">
              <div>
                <div class="label">成交量</div>
                <div class="value">93000 吨</div>
              </div>
              <div>
                <div class="label">成交额</div>
                <div class="value">5303500 元</div>
              </div>
              <div>
                <div class="label">成交均价</div>
                <div class="value">57.03 元/吨</div>
              </div>
            </div>
          </div>
          <div></div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'

const activeName = ref('first')
const handleClick = (name) => {
  console.log(name)
}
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
</script>
<script>
import chartVue from './components/chart.vue'
export default {
  components: {
    chartVue,
  },
}
</script>
<style lang="scss" scoped>
.card {
  position: relative;
}
.more {
  align-items: center;
  text-align: center;
  /* 二级标题颜色 */
  color: #474c54;
  position: absolute;
  top: 0px;
  right: 0;
}
.list {
  display: flex;
  justify-content: space-between;
  .c-pic {
    padding-right: 20px;
    img {
      width: 646px;
      height: 325px;
      border-radius: 6px;
    }
  }
  ul {
    flex: 1 0 0;
    li {
      padding-bottom: 25px;
    }
    a {
      display: flex;
      font-size: 14px;
      line-height: 25px;
      color: #191d23;
      justify-content: space-between;
      &:hover .title {
        color: #1f4b3f;
        font-weight: 600;
      }
      .title {
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        flex: 80% 0 0;
      }
      .point {
        color: rgba(128, 128, 128, 0.8);
      }
      .time {
        color: rgba(128, 128, 128, 0.8);
      }
    }
  }
}
.c-card {
  .cell:nth-child(1) {
    flex: 66% 0 0;
    margin-right: 24px;
  }
  .cell:nth-child(2) {
    flex: 1 0 0;
  }
}
.cell {
  border: 1px solid #efefef;
  border-radius: 8px;
  height: 500px;
}
.box {
  padding: 15px 0;
  .box-title {
    font-size: 14px;
    line-height: 25px;
    padding-left: 16px;
    padding-bottom:10px;
    position: relative;
    color: #1f4b3f;
    &::before {
      position: absolute;
      left: 0;
      top: 7px;
      content: '';
      width: 3px;
      height: 13px;
      background: #1f4b3f;
      border-radius: 35px;
    }
  }
}
.c-table-list {
  border: 1px solid #efefef;
  border-bottom: none;
  line-height: 52px;
  > div {
    display: flex;
  }
  .label {
    padding-left: 20px;
    flex: 50% 0 0;
    border-right: 1px solid #efefef;
    border-bottom: 1px solid #efefef;
  }
  .value {
    padding-left: 20px;
    flex: 50% 0 0;
    border-bottom: 1px solid #efefef;
  }
}
</style>
<style scoped>
:deep().el-button {
  padding: 0 8px;
}
</style>
