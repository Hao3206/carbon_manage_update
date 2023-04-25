<template>
  <div>
    <div class="c-page-title">碳培训</div>
    <div class="c-card">
      <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
        <el-tab-pane label="资料分类1" name="first">
          <div class="c-list">
            <div class="c-cell" v-for="i in 6" :key="i">
              <div class="title">双碳战略规划高级研修班</div>
              <div class="desc">
                基于浙东碳管理平台产品碳足迹测算及结果，根据ISO
                14067及PCR要求输出碳足迹报告（由认证机构盖章）及证书
              </div>
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="资料分类2" name="second">
          <div class="c-list">
            <div class="c-cell" v-for="i in 6" :key="i">
              <div class="title">碳排放交易员线上培训</div>
              <div class="desc">
                基于浙东碳管理平台产品碳足迹测算及结果，根据ISO
                14067及PCR要求输出碳足迹报告（由认证机构盖章）及证书
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
const activeName = ref('first')
const handleClick = (name) => {
  console.log(name)
}
</script>
<style lang="scss" scoped>
.c-list {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  .c-cell {
    flex: calc(50% - 12px) 0 0;
    border: 1px solid #efefef;
    border-radius: 6px;
    padding: 4px 20px 10px;
    margin-bottom: 20px;
    .title {
      font-weight: 400;
      font-size: 18px;
      line-height: 25px;
      color: #000000;
      padding: 13px 0;
    }
    .desc {
      font-weight: 400;
      font-size: 14px;
      line-height: 24px;
      /* 弱化处理颜色 */
      color: rgba(128, 128, 128, 0.8);
      height: 42px;
      overflow: hidden;
    }
  }
}
</style>
