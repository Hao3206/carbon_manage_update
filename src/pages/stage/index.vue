<template>
  <div>
    <div class="c-page-title">碳工作台</div>
    <div class="c-part-one">
      <div class="brief">
        <div class="title">碳排概述</div>
        <div class="box-wrap">
          <div class="box">
            <div class="title2">
              <img src="~@/assets/images/icon-pie.png" alt="" />
              碳排总量<span class="unit">/tCO₂e</span>
            </div>
            <div class="con">7257.53<span class="unit"></span></div>
            <div class="compare">
              上年<span class="ml10">6833</span>
              <span class="ml20 c-tag">5.85%</span>
            </div>
          </div>
          <div class="box">
            <div class="title2">
              <img src="~@/assets/images/icon-power.png" alt="" />
              碳排放强度 <span class="unit">kgCO₂e/万元</span>
            </div>
            <div class="con">53.23<span class="unit"></span></div>
            <div class="compare">
              上年<span class="ml10">50.34</span>
              <span class="ml20 c-tag down">5.43%</span>
            </div>
          </div>
          <div class="box">
            <div class="title2">
              <img src="~@/assets/images/icon-bar.png" alt="" />
              碳排水平 <span class="unit">较国家碳排标准</span>
            </div>
            <div class="circle">高</div>
          </div>
        </div>
      </div>
      <carbonIndex></carbonIndex>
    </div>
    <div class="c-part-two pb30">
      <div class="left">
        <detailVue></detailVue>
      </div>
      <div class="right">
        <totalVue></totalVue>
      </div>
    </div>
  </div>
</template>
<script setup>
import totalVue from './components/total.vue'
import detailVue from './components/detail.vue'
import carbonIndex from './components/carbon-index.vue';
</script>
<script>
export default {
  components: {
    totalVue,
    detailVue,
    carbonIndex,
  },
}
</script>
<style lang="scss" scoped>
.c-part-one {
  display: flex;
  .c-index {
    flex: 1 0 0;
    box-shadow: 0px 0px 8px 0px rgba(63, 133, 107, 0.08);
    border-radius: 6px 6px 6px 6px;
  }
  .brief {
    width: 63.6%;
    flex: 63.6% 0 0;
    height: 261px;
    margin-right: 20px;
    padding: 0 20px 20px;
    background: #ffffff;
    box-shadow: 0px 0px 8px 0px rgba(63, 133, 107, 0.08);
    border-radius: 6px 6px 6px 6px;

    .title {
      font-size: 20px;
      padding: 20px 0;
      font-weight: 500;
      color: #191d23;
      line-height: 25px;
    }
    .box-wrap {
      display: flex;
      justify-content: space-between;
    }
    .box {
      width: calc(33.33% - 10px);
      height: 174px;
      justify-content: space-between;
      border-radius: 8px 8px 8px 8px;
      border: 1px solid #efefef;
      padding: 15px;
      .title2 {
        position: relative;
        padding-bottom: 12px;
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
        span{
            color: #474C54
        }
      }
      .circle {
        width: 93px;
        line-height: 93px;
        text-align: center;
        border-radius: 50%;
        background: rgba(234, 107, 107, 0.1);
        color: #ea6b6b;
        font-size: 40px;
        font-weight: 600;
      }
      .c-tag {
        width: 52px;
        line-height: 24px;
        padding: 0 5px 0 20px;
        border-radius: 10px;
        font-size: 12px;
        font-weight: 500;
        color: #5bbb7b!important;
        background: rgba(91, 187, 123, 0.15) url(@/assets/images/icon-up.png)
          no-repeat 5px 40%/14px 14px;
      }
      .c-tag .down {
        background: rgba(234, 107, 107, 0.15) url(@/assets/images/icon-down.png)
          no-repeat 5px 40%/14px 14px;
      }
    }
  }
}
.c-part-two {
    display: flex;
    background: #fff;
    margin-top: 20px;
    padding: 0 20px;
  .left {
    width: 63.61%;
    flex: 63.61% 0 0;
    margin-right: 20px;
  }
  .right {
    flex: 1 0 0;
  }
}
</style>
