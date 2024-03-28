<template>
  <div>
    <div class="c-page-title">产品碳足迹</div>
    <div class="c-card">
      <div class="flex-bt pb20">
        <div>
          <el-input
            v-model="name"
            :suffix-icon="Search"
            class="w280"
            placeholder="请输入关键词搜索"
          />
          <el-select
            class="w280 ml10"
            v-model="status"
            placeholder="请选择状态"
            @change="changeStat"
          >
            <el-option
              v-for="item in statusOptions"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </div>
        <el-button type="primary" :icon="Plus" @click="openCreatePro('create')">
          新建产品
        </el-button>
      </div>
      <el-table
        :data="tableData.records"
        border
        style="width: 100%"
        :row-class-name="tableRowClassName"
      >
        <el-table-column
          :show-overflow-tooltip="true"
          prop="name"
          label="产品名称"
          width="180"
        />
        <el-table-column
          :show-overflow-tooltip="true"
          prop="type"
          label="型号"
          width="180"
        >
          <template #default="scope">
            {{ scope.row.type == 'default' ? '预置' : '用户自定义' }}
          </template>
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="quantity"
          label="数量/单位"
          width="80"
        />

        <el-table-column
          :show-overflow-tooltip="true"
          prop="unitquantity"
          label="单位产品重量/kg"
          width="150"
        />
        <el-table-column
          :show-overflow-tooltip="true"
          prop="range"
          label="生命周期边界"
          width="120"
        >
          <!-- <template #default="scope">
            {{ dates.formatDate(scope.row.registerTime) }}
          </template> -->
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="timescope"
          label="数据统计时段"
          width="180"
        >
          <template #default="scope">
            {{ dates.formatDate(scope.row.updateTime) }}
          </template>
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="updateTime"
          label="创建时间"
          width="180"
        >
          <template #default="scope">
            {{ dates.formatDate(scope.row.updateTime) }}
          </template>
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="status"
          label="状态"
          width="180"
        >
          <template #default="scope">
            {{ dates.formatDate(scope.row.registerTime) }}
            <!-- 模型创建 -->
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
            <el-link
              class="mr20"
              type="success"
              @click="jumpToDetail(scope.row.datasetId)"
            >
              详情
            </el-link>
            <el-link
              class="mr20"
              type="success"
              @click="openCreatePro('copy', scope.$index)"
              >复制</el-link
            >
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
          :total="tableData.total"
          :page-size="tableData.pageSize"
          :current-page="curPage"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </div>
  <!-- <createFactorVue
    :show="showCreateFactor"
    :type="editType"
    @confirm="saveFactor"
    @close="cancelFactor"
  ></createFactorVue> -->
  <createPro
    :show="showPro"
    :type="createType"
    :curItem="curItem"
    @close="showPro = false"
    @confirm="confirmCreatePro"
  ></createPro>
</template>
<script setup>
import { ref, getCurrentInstance } from 'vue'
import { Search, Plus } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import dates from '@/utils/dates.js'
import createPro from './components/createPro.vue'
const { proxy } = getCurrentInstance()
const router = useRouter()
const jumpToDetail = (id) => {
  router.push({
    name: 'life-detail',
    query: {
      id: id,
    },
  })
}
/**
 * 筛选
 */
const name = ref('')
// 状态选择
const status = ref()
const changeStat = (v) => {}
const statusOptions = ref([
  {
    id: 1,
    name: '状态1',
  },
  {
    id: 2,
    name: '状态2',
  },
])

/**
 * 表格数据
 */
const curPage = ref(1)
const handleCurrentChange = (page) => {
  curPage.value = page
  getPageData(page)
}
/**
 * 类别样例数据
 */
const tableData = ref({
  records: [
    {
      id: 1,
      name: 'RE50的淋浴房',
      type: '卫产品浴',
      quantity: '1套',
      unitquantity: '68.8',
      range: '从摇篮到大门',
      timescope: '2023年度',
      updateTime: '2024-3-15',
      status: '已完成',
    },
  ],
  page: 1,
  total: 100,
  pageSize: 20,
})
const getPageData = async (page) => {}
getPageData(1)
// 新建复制产品
const showPro = ref(false)
const createType = ref('create')
const curItem = ref({})
const openCreatePro = (type, index) => {
  createType.value = type
  showPro.value = true
  if (type == 'copy') {
    curItem.value = tableData.value.records[index]
  }
}
const confirmCreatePro = () => {
  // 刷新列表
  getPageData(1)
}
const tableRowClassName = ({ row, rowIndex }) => {
  if (rowIndex % 2 == 0) {
    return 'bg-lightgreen'
  } else {
    return ''
  }
}
</script>
<script>
// import createFactorVue from './components/createFactorLibrary.vue'
import { useRouter } from 'vue-router'
// export default {
//   components: {
//     createFactorVue,
//   },
// }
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
