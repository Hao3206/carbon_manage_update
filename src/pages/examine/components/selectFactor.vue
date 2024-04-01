<template>
  <el-dialog
    title="选择碳排因子"
    v-model="showDialog"
    width="800px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div>
      <el-form label-position="top">
        <div class="flex-l">
          <el-form-item class="mr20" label="数据库">
            <el-select
              class="w200"
              v-model="filters.carbon_library_id"
              placeholder="请选择数据库"
            >
              <el-option label="全部" value="''"></el-option>
              <el-option
                :key="it.datasetId"
                v-for="it in libaries"
                :label="it.nameAbbrEn"
                :value="it.datasetId"
              />
            </el-select>
          </el-form-item>
          <el-form-item class="mr20" label="名称"
            ><el-input
              class="w200"
              v-model="filters.name"
              placeholder="请输入名称"
          /></el-form-item>
          <el-form-item class="mr20" label="单位"
            ><el-input
              class="w200"
              v-model="filters.functionalUnit"
              placeholder="请输入单位"
          /></el-form-item>
          <el-form-item class="mr20" label="单位">
            <el-button @click="getFactors" type="primary" :icon="Search"
              >搜索</el-button
            >
          </el-form-item>
        </div>
      </el-form>
      <div class="mt10">
        <el-table
          :data="tableData.records"
          border
          style="width: 100%"
          highlight-current-row
          @current-change="handleCurrentChange"
        >
          <el-table-column label="名称" prop="name" width="180" />
          <el-table-column label="单位" prop="functionalUnit" width="180" />
          <el-table-column label="碳排因子值" prop="carbonValue" />
          <el-table-column label="适用区域" prop="areaTypical" />
          <el-table-column
            label="原始数据采集时间"
            width="180"
            prop="updateTime"
          />
          <el-table-column label="操作">
            <template #default="scope">
              <el-link type="primary"
                ><el-icon><Search /></el-icon
              ></el-link>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="flex-r mt20">
        <el-pagination
          background
          layout="prev, pager, next"
          :current-page="tableData.pagination.page"
          :total="tableData.pagination.totalRecords"
          @current-change="getFactors"
        />
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">关 闭</el-button>
        <el-button type="primary" @click="confirm()">确 定</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<script setup>
import { Search } from '@element-plus/icons-vue'
import {
  defineProps,
  defineEmits,
  watch,
  ref,
  reactive,
  getCurrentInstance,
} from 'vue'
const props = defineProps({
  show: {
    type: Boolean,
  },
})

const { proxy } = getCurrentInstance()
const emits = defineEmits(['close', 'confirm'])
const close = () => {
  emits('close')
}
const confirm = () => {
  emits('confirm', currentRow.value)
}

//   过滤
const filters = ref({
  carbon_library_id: '',
  name: '',
  functionalUnit: '',
})
// 数据
const libaries = ref([])
const getFactorLibraries = async () => {
  let res = await proxy.api.examine.getFactorLibraries()
  if (res.code == 200) {
    libaries.value = res.data
    getFactors(1)
  }
}
const tableData = ref({
  records: [],
  pagination: {
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 0,
  },
})

const getFactors = async (page) => {
  let res = await proxy.api.examine.getFactorsList({
    ...filters.value,
    page,
    limit: 10,
  })
  if (res.code == 200) {
    tableData.value = res.data
  }
}
const currentRow = ref({})
const handleCurrentChange = (val) => {
  currentRow.value = val
}
const showDialog = ref(false)
watch(
  () => props.show,
  (value) => {
    if (value) {
      getFactorLibraries()
    }
    showDialog.value = value
  },
  { immediate: true }
)
</script>
<style scoped></style>
