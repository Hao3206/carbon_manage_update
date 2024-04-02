<template>
  <div>
    <div class="c-page-title">产品碳足迹</div>
    <div class="c-card">
      <div class="flex-bt pb20">
        <div>
          <el-input
            v-model="name"
            class="w280"
            placeholder="请输入关键词搜索"
            @keyup.enter="() => getPageData(1)"
          >
            <template #suffix>
              <!--   vue3图标使用方式  -->
              <el-icon class="el-input__icon">
                <component :is="Search" @click="() => getPageData(1)" />
              </el-icon>
            </template>
          </el-input>
          <el-select
            class="w280 ml10"
            v-model="status"
            placeholder="请选择状态"
            @change="changeStat"
          >
            <el-option
              v-for="item in statusOptions"
              :key="item"
              :label="item"
              :value="item"
            />
          </el-select>
        </div>
        <el-button type="primary" :icon="Plus" @click="openCreatePro('create')">
          新建产品
        </el-button>
      </div>
      <el-table
        :data="tableData.data"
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
          prop="model"
          label="型号"
          width="180"
        >
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="quantity"
          label="数量/单位"
          width="80"
        >
          <template #default="scope">
            {{ scope.row.quantity }} /{{ scope.row.unit }}
          </template>
        </el-table-column>

        <el-table-column
          :show-overflow-tooltip="true"
          prop="weight"
          label="单位产品重量/kg"
          width="150"
        />
        <el-table-column
          :show-overflow-tooltip="true"
          prop="boundary"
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
          width="280"
        >
          <template #default="scope">
            {{
              dates.formatDate(
                scope.row.timePeriod.split(',')[0] * 1,
                'yyyy-MM-dd'
              )
            }}
            至
            {{
              dates.formatDate(
                scope.row.timePeriod.split(',')[1] * 1,
                'yyyy-MM-dd'
              )
            }}
          </template>
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="created_at"
          label="创建时间"
          width="180"
        >
          <!-- <template #default="scope">
            {{ dates.formatDate(scope.row.created_at) }}
          </template> -->
        </el-table-column>
        <el-table-column
          :show-overflow-tooltip="true"
          prop="status"
          label="状态"
          width="180"
        >
        </el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
            <el-link
              class="mr20"
              type="success"
              @click="jumpToDetail(scope.row.id)"
            >
              详情
            </el-link>
            <el-link
              class="mr20"
              type="success"
              @click="openCreatePro('copy', scope.$index)"
              >复制</el-link
            >
            <el-link
              class="mr20"
              type="success"
              @click="openCreatePro('edit', scope.$index)"
              >编辑</el-link
            >
            <el-link type="success" @click="deleteItem(scope.row.id)"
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
          :current-page="tableData.page"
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
import { ref, getCurrentInstance, onMounted } from 'vue'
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
const changeStat = (v) => {
  getPageData(1)
}
const statusOptions = ref([])
const getSts = async () => {
  let res = await proxy.api.life.getProSt()
  if (res.code == 200) {
    if (Object.prototype.toString.call(res.data) == '[object Array]') {
      statusOptions.value = res.data
    }
  }
}

/**
 * 表格数据
 */
const handleCurrentChange = (page) => {
  getPageData(page)
}
/**
 * 类别样例数据
 */
const tableData = ref({
  data: [],
  page: 1,
  total: 100,
  pageSize: 20,
})
const getPageData = async (page = 1) => {
  let res = await proxy.api.life.getProducts({
    page,
    name: name.value,
    status: status.value,
  })
  if (res.code == 200) {
    tableData.value = res.data
  }
}
// 新建复制产品
const showPro = ref(false)
const createType = ref('create')
const curItem = ref({})
const openCreatePro = (type, index) => {
  createType.value = type
  showPro.value = true
  if (type != 'create') {
    curItem.value = tableData.value.data[index]
  }
}
const confirmCreatePro = () => {
  // 刷新列表
  getPageData(1)
}
const deleteItemConf = async (id) => {
  let res = await proxy.api.life.delPro(id)
  if(res.code == 200) {
    ElMessage({
      type: 'success',
      message: '删除成功'
    })
    getPageData(1)
  }
}
const deleteItem = (id) => {
  // 删除
  ElMessageBox.confirm('确认删除吗？', 'Warning', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        deleteItemConf(id)
        // listData[lIndex].datas[dIndex].tableData.splice(index, 1)
      })
      .catch(() => {
        ElMessage({
          type: 'info',
          message: '删除已取消',
        })
      })
}
const tableRowClassName = ({ row, rowIndex }) => {
  if (rowIndex % 2 == 0) {
    return 'bg-lightgreen'
  } else {
    return ''
  }
}
onMounted(() => {
  getPageData(1)
  getSts()
})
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
