<template>
  <el-dialog
    title="选择生成因子的产品"
    v-model="showDialog"
    width="80%"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div>
      <div class="filters-wrap">
        <div class="filters">
          <div class="cell">
            <div class="label">场站</div>
            <div class="fill">
              <el-select
                class="wp"
                v-model="filters.status"
                placeholder="请选择场站"
              >
                <el-option
                  v-for="item in stationOptions"
                  :key="item.value"
                  :label="item.title"
                  :value="item.value"
                />
              </el-select>
            </div>
          </div>
          <div class="cell">
            <div class="label">产品名称</div>
            <div class="fill">
              <el-input
                v-model="filters.productName"
                placeholder="请输入"
              ></el-input>
            </div>
          </div>
          <div class="cell">
            <div class="label">型号</div>
            <div class="fill">
              <el-input v-model="filters.model" placeholder="请输入"></el-input>
            </div>
          </div>
        </div>
        <div class="filters">
          <div class="cell">
            <div class="label">生命周期边界</div>
            <div class="fill">
              <el-input
                v-model="filters.boundary"
                placeholder="请输入"
              ></el-input>
            </div>
          </div>
          <div class="cell">
            <div class="label">状态</div>
            <div class="fill">
              <el-select
                class="wp"
                v-model="filters.status"
                placeholder="请选择状态"
              >
                <el-option
                  v-for="item in [{ title: '生效', value: 1 }]"
                  :key="item.value"
                  :label="item.title"
                  :value="item.value"
                />
              </el-select>
            </div>
          </div>
          <div class="cell"></div>
        </div>
        <div class="flex-c pt20">
          <el-button type="primary" :icon="Search" @click="search"
            >搜索</el-button
          >
        </div>
      </div>
      <div>
        <el-table :data="tableData" border style="width: 100%">
          <el-table-column prop="productName" label="产品名称" width="180" />
          <el-table-column prop="model" label="型号" width="120"></el-table-column>
          <el-table-column prop="unit" label="数量/单位" width="120" />
          <el-table-column
            prop="perWeight"
            label="单位产品重量/kg"
            width="180"
          />
          <el-table-column prop="boundary" label="生命周期边界" width="120" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="scope">
                  <div
                    class="circle-icon"
                    :class="scope.row.status == 0 ? 'stop' : ''"
                  ></div>
                  {{ scope.row.status == 1 ? '生效' : '停用' }}
                </template>
          </el-table-column>
          <el-table-column prop="createTime" label="创建时间" />
        </el-table>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">取 消</el-button>
        <el-button type="primary" @click="confirm()">保 存</el-button>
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
const filters = ref({
  station: 1,
  productName: '',
  model: '',
  boundary: '',
  status: 1,
})
const resetFields = () => {
  filters.value = {
    station: '',
    productName: '',
    model: '',
    boundary: '',
    status: 1,
  }
}
const stationOptions = ref([
  { title: '陆地', value: 1 },
  { title: '淡水', value: 2 },
  { title: '海洋', value: 3 },
])
const search = () => {}
const tableData = ref([
  {
    station: '陆地',
    productName: '移动式空调',
    model: 'R-404A',
    boundary: '-',
    unit: 'gCO₂e',
    perWeight: '100',
    status: 1,
    createTime: '2023-03-22 16:11:24',
  },
  {
    station: '陆地',
    productName: '移动式空调',
    model: 'R-404A',
    boundary: '-',
    unit: 'gCO₂e',
    perWeight: '100',
    status: 1,
    createTime: '2023-03-22 16:11:24',
  },
])
</script>
<style scoped lang="scss">
.filters-wrap {
  background: #ffffff;
  padding: 0 24px 20px;
  /* 卡片投影 */
  box-shadow: 0px 0px 8px rgba(63, 133, 107, 0.08);
  border-radius: 6px;
}
.filters {
  padding-top: 20px;
  display: flex;
  .cell {
    flex: calc(33% - 12px) 0 0;
    margin-right: 24px;
    .label {
      color: #808080;
      font-size: 12px;
      margin-bottom: 8px;
      line-height: 17px;
    }
  }
}

.circle-icon {
  width: 8px;
  height: 8px;
  background: #58b17d;
  border-radius: 50%;
  margin-right: 10px;
  display: inline-block;
  &.stop {
    background: #bfc3c2;
  }
}
</style>
