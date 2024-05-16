<template>
  <div>
    <div class="c-page-title">环境影响因子库</div>
    <div class="c-card">
      <div class="flex-bt pb20">
        <el-input
          v-model="name"
          :suffix-icon="Search"
          class="w280"
          placeholder="请输入因子库名称"
        />
        <el-button
          type="primary"
          :icon="Plus"
          @click="openCreateFactor('create')"
        >
          新增因子库
        </el-button>
      </div>
      <el-table
        :data="tableData"
        border
        style="width: 100%"
        :row-class-name="tableRowClassName"
      >
        <el-table-column
          :show-overflow-tooltip="true"
          prop="nameAbbrEn"
          label="因子库名称"
          width="180"
        />
        <el-table-column
          :show-overflow-tooltip="true"
          prop="type"
          label="类型"
          width="180"
        >
          <template #default="scope">
            {{ scope.row.type == 'default' ? '预置' : '用户自定义' }}
          </template>
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="version"
          label="因子库版本"
          width="120"
        />
        <el-table-column
          :show-overflow-tooltip="true"
          prop="copyrightOwner"
          label="版权所有人"
          width="220"
        />
        <el-table-column
          :show-overflow-tooltip="true"
          prop="registerTime"
          label="创建时间"
          width="180"
        >
          <template #default="scope">
            {{ dates.formatDate(scope.row.registerTime) }}
          </template>
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="updateTime"
          label="最近修改时间"
          width="180"
        >
          <template #default="scope">
            {{ dates.formatDate(scope.row.updateTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
            <el-link class="mr20" type="success" @click="jumpToDetail(scope.row.datasetId,scope.row.nameAbbrEn)">
              详情
            </el-link>
            <!-- <el-link
              class="mr20"
              type="success"
              @click="openCreateFactor('preview', scope.$index)"
              >基本信息</el-link
            > -->
            <el-link type="success" @click="deleteItem(scope.$index)"
              >删除</el-link
            >
          </template>
        </el-table-column>
      </el-table>
      <div class="flex-r pt20">
        <el-pagination
          layout="prev, pager, next"
          hide-on-single-page
          :total="20"
          :page-size="20"
          :current-page="curPage"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </div>
  <createFactorVue
    :show="showCreateFactor"
    :type="editType"
    @confirm="saveFactor"
    @close="cancelFactor"
  ></createFactorVue>
</template>
<script setup>
import { ref, getCurrentInstance } from 'vue'
import { Search, Plus } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import dates from '@/utils/dates.js'
const { proxy } = getCurrentInstance()
const router = useRouter()
const jumpToDetail = (id,nameAbbrEn) => {
  console.log(nameAbbrEn)
  router.push({
    name: 'factorDetail',
    query: {
      id: id,
      nameAbbrEn:nameAbbrEn

    }
  })
}
const name = ref('')

const showCreateFactor = ref(false)
const editType = ref('preview')
const openCreateFactor = (type, index) => {
  editType.value = type
  showCreateFactor.value = true
}
const saveFactor = () => {
  showCreateFactor.value = false
}
const cancelFactor = () => {
  showCreateFactor.value = false
}

const tableRowClassName = ({ row, rowIndex }) => {
  if (rowIndex % 2 == 0) {
    return 'bg-lightgreen'
  } else {
    return ''
  }
}

const curPage = ref(1)
const handleCurrentChange = (page) => {
  curPage.value = page
}

const deleteItem = (index) => {
  ElMessageBox.confirm('确认删除吗？', 'Warning', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      let id = tableData.value[index].datasetId
      ElMessage({
        type: 'success',
        message: '删除成功',
      })
      tableData.value.records.splice(index, 1)
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '删除已取消',
      })
    })
}
const tableData = ref([])
const getFactorLibraries = async () => {
  let res = await proxy.api.examine.getFactorLibraries()
  if (res.code == 200) {
    tableData.value = res.data
  }
}
getFactorLibraries()
</script>
<script>
import createFactorVue from './components/createFactorLibrary.vue'
import { useRouter } from 'vue-router'
export default {
  components: {
    createFactorVue,
  },
}
</script>
<style lang="scss" scoped></style>
<style scoped>
:deep().el-table thead.is-group th.el-table__cell {
  background: #fff;
}
:deep().bg-lightgreen {
  background: #f2f8f2 !important;
}
:deep().el-table tbody tr:hover > td {
  background-color: #c2ddcb !important;
}
</style>
