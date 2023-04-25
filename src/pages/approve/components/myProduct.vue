<template>
  <el-dialog
    title="我的产品"
    v-model="showDialog"
    width="680px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div>
      <div>
        <el-input
          @keyup.enter="searchPro"
          class="wp"
          v-model="productName"
          placeholder="请输入产品名称"
          :suffix-icon="Search"
        ></el-input>
      </div>
      <div class="box">
        <div class="left">
          <div
            class="cell"
            v-for="(it, index) in listData"
            :key="it.id"
            :class="curIndex == index ? 'active' : ''"
            @click="selectItem(index)"
          >
            <div class="main">
              {{ it.title }}
            </div>
            <div class="data">1 Item(s)</div>
          </div>
        </div>
        <div class="right">
          <div class="title">{{ curItem.title }}</div>
          <div class="brief">
            <div class="label">功能单位碳排放量</div>
            <div class="unit">kg CO₂e / Item(s)</div>
            <div class="total">≈31.83134317</div>
          </div>
          <div class="c-details">
            <div class="cell">
              <div class="label">企业名</div>
              <div class="value">演示场站</div>
            </div>
            <div class="cell">
              <div class="label">产品类型</div>
              <div class="value">浙东碳管理平台演示场站</div>
            </div>
            <div class="cell">
              <div class="label">数据统计时段</div>
              <div class="value">浙东碳管理平台演示场站</div>
            </div>
            <div class="cell">
              <div class="label">产品型号</div>
              <div class="value">浙东碳管理平台演示场站</div>
            </div>
            <div class="cell">
              <div class="label">数量/单位</div>
              <div class="value">20000/Item(s)</div>
            </div>
            <div class="cell">
              <div class="label">产品单位重量/kg</div>
              <div class="value">0.325</div>
            </div>
            <div class="cell">
              <div class="label">生命周期边界</div>
              <div class="value">-</div>
            </div>
            <div class="cell">
              <div class="label">边界定义</div>
              <div class="value">-</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">取 消</el-button>
        <el-button type="primary" @click="confirm()">确认选择该产品</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<script setup>
import { defineProps, defineEmits, watch, ref, reactive } from 'vue'
import { Search } from '@element-plus/icons-vue'
const props = defineProps({
  show: {
    type: Boolean,
  },
})
const emits = defineEmits(['close', 'confirm'])
const close = () => {
  emits('close')
}
const confirm = () => {
  emits('close')
}
const showDialog = ref(false)
watch(
  () => props.show,
  (vlaue) => {
    showDialog.value = vlaue
  },
  { immediate: true }
)

const listData = ref([
  {
    id: 1,
    title: '苹果',
  },
  {
    id: 2,
    title: '轮胎',
  },
  {
    id: 3,
    title: 'RPET收纳盒',
  },
  {
    id: 4,
    title: 'RPET收纳盒',
  },
  {
    id: 5,
    title: 'RPET收纳盒',
  },
])
const productName = ref('')
const curIndex = ref(0)
const curItem = ref({})
curItem.value = listData.value[curIndex.value]
const searchPro = () => {}
const selectItem = (index) => {
    curIndex.value = index
    curItem.value = listData.value[index]
}
</script>
<style scoped lang="scss">
.box {
  background: #f7f8f9;
  border-radius: 6px;
  display: flex;
  margin-top: 24px;
  .left {
    flex: 213px 0 0;
    padding: 20px;
    border-right: 1px solid #e3e6eb;
    .cell {
      font-weight: 400;
      font-size: 14px;
      line-height: 20px;
      padding: 0 12px;
      color: #474c54;
    //   &:hover,
      &.active {
        border-radius: 6px;
        background: #c2ddcb;
        color: #1f4b3f;
      }

      .main {
        color: #474c54;
        padding: 7px 0 4px;
      }
      .data {
        font-size: 12px;
        line-height: 17px;
        padding-bottom: 7px;
      }
    }
  }
  .right {
    flex: 1 0 0;
    padding: 20px 20px 14px;
    .title {
      font-weight: 600;
      font-size: 20px;
      line-height: 28px;
      color: #1f4b3f;
    }
    .brief {
      .label {
        padding: 23px 0 10px;
        font-weight: 400;
        font-size: 12px;
        line-height: 17px;
        color: #474c54;
      }
      .total {
        font-weight: 600;
        font-size: 20px;
        line-height: 28px;
        color: #1f4b3f;
        padding-bottom: 20px;
      }
      .unit {
        font-weight: 400;
        font-size: 12px;
        line-height: 17px;
        color: rgba(128, 128, 128, 0.8);
        padding-bottom: 10px;
      }
    }
    .green {
      font-weight: 400;
      font-size: 12px;
      line-height: 17px;
      color: #58b17d;
    }
    .c-details {
      display: flex;
      flex-wrap: wrap;
      .cell {
        flex: 50% 0 0;
        padding-bottom: 18px;
        .label {
          font-weight: 400;
          font-size: 12px;
          line-height: 17px;
          padding-bottom: 6px;
          color: rgba(128, 128, 128, 0.8);
        }
        .value {
          font-weight: 400;
          font-size: 14px;
          line-height: 20px;
          color: #474c54;
        }
      }
    }
  }
}
</style>
