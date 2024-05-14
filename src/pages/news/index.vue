<template>
  <div class="c-page-title">CBAM填报指引</div>

  <div class="c-card guide-title">

    <span class="label">相关文件：</span><br>
    <span class="attachment-label">附件: 通讯表单 CBAM communication template for installations 23.10.2023.xlsx</span>

    <el-button
              type="primary"
              class="download-button ml20"
              icon="Download"
              @click="downloadReport"
              >下载</el-button
            >
  </div>
  <div class="c-card guide-title">
  填报指南：
  <div class="gallery">
    <!-- 添加所有25张图片 -->
    <img src="~@/assets/images/tgs_00.png" alt="Slide 1">
    <img src="~@/assets/images/tgs_01.png" alt="Slide 1">
    <img src="~@/assets/images/tgs_02.png" alt="Slide 2">
    <img src="~@/assets/images/tgs_03.png" alt="Slide 3">
    <img src="~@/assets/images/tgs_04.png" alt="Slide 4">
    <img src="~@/assets/images/tgs_05.png" alt="Slide 5">
    <img src="~@/assets/images/tgs_06.png" alt="Slide 6">
    <img src="~@/assets/images/tgs_07.png" alt="Slide 7">
    <img src="~@/assets/images/tgs_08.png" alt="Slide 8">
    <img src="~@/assets/images/tgs_09.png" alt="Slide 9">
    <img src="~@/assets/images/tgs_10.png" alt="Slide 10">
    <img src="~@/assets/images/tgs_11.png" alt="Slide 11">
    <img src="~@/assets/images/tgs_12.png" alt="Slide 12">
    <img src="~@/assets/images/tgs_13.png" alt="Slide 13">
    <img src="~@/assets/images/tgs_14.png" alt="Slide 14">
    <img src="~@/assets/images/tgs_15.png" alt="Slide 15">
    <img src="~@/assets/images/tgs_16.png" alt="Slide 16">
    <img src="~@/assets/images/tgs_17.png" alt="Slide 17">
    <img src="~@/assets/images/tgs_18.png" alt="Slide 18">
    <img src="~@/assets/images/tgs_19.png" alt="Slide 19">
    <img src="~@/assets/images/tgs_20.png" alt="Slide 20">
    <img src="~@/assets/images/tgs_21.png" alt="Slide 21">
    <img src="~@/assets/images/tgs_22.png" alt="Slide 22">
    <img src="~@/assets/images/tgs_23.png" alt="Slide 23">
    <img src="~@/assets/images/tgs_24.png" alt="Slide 24">
    <img src="~@/assets/images/tgs_25.png" alt="Slide 25">
  </div>
</div>

</template>
<script setup>
import { ref, getCurrentInstance } from 'vue'
import dates from '@/utils/dates.js'
const { proxy } = getCurrentInstance()

const activeName = ref('first')
</script>
<script>
import chartVue from './components/chart.vue'
export default {
  components: {
    chartVue,
  },
}

const downloadReport = () => {
  const url = 'path_to_your_file/CBAM_communication_template_for_installations_23.10.2023.xlsx'; // 替换为实际的文件URL
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'CBAM communication template for installations 23.10.2023.xlsx'); // 设置下载的文件名
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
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
/* :deep().el-button {
  padding: 0 8px;
} */

.download-button {
  margin-top: 20px;
  margin-bottom: 20px;
}

.guide-title {
  font-size: 24px; /* 调整“填报指南”标题的大小 */
  font-weight: bold;
  margin-top: 20px;
  margin-bottom: 10px;
}

.gallery img {
    width: 100%;        /* 图片宽度适应其容器宽度 */
    height: auto;       /* 高度自动调整以保持图片宽高比 */
    margin-bottom: 10px; /* 添加一些底部外边距 */
}

.label {
  font-size: 24px; /* "相关文件"文字大小 */
}

.attachment-label {
  font-size: 20px; /* "附件"文字大小，相对更小 */
  margin-right: 5px; /* 右边距 */
}

.file-name {
  font-size: 14px; /* 文件名文字大小，与"附件"一致 */
  margin-left: 5px; /* 左边距 */
  white-space: nowrap; /* 不换行 */
  overflow: hidden; /* 隐藏溢出的内容 */
  text-overflow: ellipsis; /* 用省略号表示被截断的文本 */
  max-width: 60%; /* 最大宽度限制 */
}

:deep(.el-button.download-button) {
  font-size: 16px; /* 增大按钮内文字大小 */
  padding: 10px 20px; /* 调整按钮内边距 */
}


</style>

