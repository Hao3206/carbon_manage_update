<template>
  <div>
    <!-- <div class="c-page-title">行业资讯</div>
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
            </ul>
          </div>
        </el-tab-pane>
        <el-tab-pane label="行业动态" name="second">无数据</el-tab-pane>
        <el-tab-pane label="原创干货" name="third">无数据</el-tab-pane>
        <el-tab-pane label="政策解读" name="fourth">无数据</el-tab-pane>
      </el-tabs>
    </div> -->
    <div class="c-card mt20">
      <div class="c-card-title pb20">碳价行情</div>
      <div class="clearfix">
        <div class="cell fl" :class="showTradeInfo ? '' : 'larger'">
          <chartVue></chartVue>
        </div>
        <div class="cell p20 fl" :class="showTradeInfo ? '' : 'close'">
          <div class="open-box" v-if="!showTradeInfo" @click="toggleTradeInfo">
            展开成交情况
          </div>
          <div class="flex-bt">
            <div>{{ tradeData.date }}配额成交情况</div>
            <div class="f12" @click="toggleTradeInfo">
              <span v-if="showTradeInfo">收起成交情况</span>
              <span v-else>展开成交情况</span>
            </div>
          </div>
          <div class="box">
            <div class="box-title">大宗交易</div>
            <div class="c-table-list">
              <div>
                <div class="label">成交量</div>
                <div class="value">{{ tradeData.info.DZ_INFO.volume }}</div>
              </div>
              <div>
                <div class="label">成交额</div>
                <div class="value">{{ tradeData.info.DZ_INFO.amount }}</div>
              </div>
              <div>
                <div class="label">成交均价</div>
                <div class="value">
                  {{ tradeData.info.DZ_INFO.average_price }}
                </div>
              </div>
            </div>
          </div>
          <div class="box">
            <div class="box-title">挂牌交易</div>
            <div class="c-table-list">
              <div>
                <div class="label">成交量</div>
                <div class="value">{{ tradeData.info.GP_INFO.volume }}</div>
              </div>
              <div>
                <div class="label">成交额</div>
                <div class="value">{{ tradeData.info.GP_INFO.amount }}</div>
              </div>
              <div>
                <div class="label">成交均价</div>
                <div class="value">
                  {{ tradeData.info.GP_INFO.average_price }}
                </div>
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
import { ref, getCurrentInstance } from 'vue'
import dates from '@/utils/dates.js'
const { proxy } = getCurrentInstance()

const activeName = ref('first')
const handleClick = (name) => {
  console.log(name)
}
var showTradeInfo = ref(true)
const toggleTradeInfo = () => {
  showTradeInfo.value = !showTradeInfo.value
}
// 获取交易数据
const tradeData = ref({
  date: '',
  info: {
    DZ_INFO: {},
    GP_INFO: {},
  },
})
const getTradeInfo = async () => {
  let res = await proxy.api.news.getTradeInfo()
  if (res && res.code == 200) {
    tradeData.value = res.data
  }
}
getTradeInfo()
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
  width: 100%;
  .cell:nth-child(1) {
    width: 64%;
    margin-right: 24px;
  }
  .cell:nth-child(1).larger {
    width: calc(100% - 70px);
  }
  .cell:nth-child(2) {
    width: 34%;
    position: relative;
  }
  .cell:nth-child(2).close {
    width: 40px;
    overflow: hidden;
  }
  .open-box {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: #fff;
    z-index: 10;
    writing-mode: vertical-rl;
    justify-content: center;
    align-items: center;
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
    padding-bottom: 10px;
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
