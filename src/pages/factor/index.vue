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
        :data="tableData.records"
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
            <el-link class="mr20" type="success" @click="jumpToDetail">
              详情
            </el-link>
            <el-link
              class="mr20"
              type="success"
              @click="openCreateFactor('preview', scope.$index)"
              >基本信息</el-link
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
          :total="900"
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
import { ref } from 'vue'
import { Search, Plus } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import dates from '@/utils/dates.js'
const router = useRouter()
const jumpToDetail = () => {
  router.push({
    name: 'factorDetail',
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
const tableData = ref({
  pageNum: 1,
  currentPage: 1,
  size: null,
  current: null,
  pageSize: 10,
  total: 9,
  pages: 9,
  records: [
    {
      datasetId: '7',
      nameAbbrEn: 'CPCD',
      type: 'default',
      url: null,
      version: '2022',
      sourceUrl: 'http://lca.cityghg.com',
      logoUrl: null,
      licenseProperty: 0,
      useAdvice: '意见、建议和反馈，烦请发邮件：ghglca@163.com',
      copyrightOwner: '生态环境部环境规划院等',
      dataSource:
        '生态环境部环境规划院,北京师范大学,中山大学,中国城市温室气体工作组.中国产品全生命周期温室气体排放系数集（2022）[R], 北京: 2022',
      releaseTime: '2021-12-13',
      institution: 'Console',
      updateTime: 1679305641000,
      registerTime: 1659286259000,
      state: '1',
      editRight: false,
      action: null,
      institutionName: 'Console',
      factoryId: null,
      factoryType: null,
      pageSize: null,
      currentPage: null,
      pages: null,
      searchName: null,
      requestPage: null,
      displayStandardOrNot: null,
      displayRank: 90,
    },
    {
      datasetId: 'c1770f26-ef90-41cf-95c3-98a309df6424',
      nameAbbrEn: 'IPCC AR6',
      type: 'default',
      url: null,
      version: 'AR6',
      sourceUrl: null,
      logoUrl: null,
      licenseProperty: null,
      useAdvice: null,
      copyrightOwner: null,
      dataSource: '',
      releaseTime: null,
      institution: 'Console',
      updateTime: 1679305548000,
      registerTime: 1678188293000,
      state: '1',
      editRight: false,
      action: null,
      institutionName: 'Console',
      factoryId: null,
      factoryType: null,
      pageSize: null,
      currentPage: null,
      pages: null,
      searchName: null,
      requestPage: null,
      displayStandardOrNot: null,
      displayRank: 80,
    },
    {
      datasetId: '1',
      nameAbbrEn: 'IPCC',
      type: 'default',
      url: null,
      version: '2014',
      sourceUrl:
        'https://www.federalregister.gov/documents/2013/11/29/2013-27996/2013-revisions-to-the-greenhouse-gas-reporting-rule-and-final-confidentiality-determinations-for-new',
      logoUrl: null,
      licenseProperty: 0,
      useAdvice: 'This is for free. The data is effective from 2014-01-01.',
      copyrightOwner: 'IPCC',
      dataSource: 'IPCC-AR5',
      releaseTime: '2013-11',
      institution: 'Console',
      updateTime: 1679305678000,
      registerTime: 1649389211000,
      state: '1',
      editRight: false,
      action: null,
      institutionName: 'Console',
      factoryId: null,
      factoryType: null,
      pageSize: null,
      currentPage: null,
      pages: null,
      searchName: null,
      requestPage: null,
      displayStandardOrNot: null,
      displayRank: 70,
    },
    {
      datasetId: '4f51c20f-286e-4c39-bab9-66582bff1751',
      nameAbbrEn: '碳排报告ISO14064标准因子库',
      type: 'default',
      url: null,
      version: null,
      sourceUrl: null,
      logoUrl: null,
      licenseProperty: null,
      useAdvice: null,
      copyrightOwner: null,
      dataSource: '',
      releaseTime: null,
      institution: 'Console',
      updateTime: 1679305696000,
      registerTime: 1671001407000,
      state: '1',
      editRight: false,
      action: null,
      institutionName: 'Console',
      factoryId: null,
      factoryType: null,
      pageSize: null,
      currentPage: null,
      pages: null,
      searchName: null,
      requestPage: null,
      displayStandardOrNot: null,
      displayRank: 2,
    },
    // {
    //   datasetId: '10',
    //   nameAbbrEn: 'Others',
    //   type: 'default',
    //   url: null,
    //   version: '',
    //   sourceUrl: null,
    //   logoUrl: null,
    //   licenseProperty: 0,
    //   useAdvice: null,
    //   copyrightOwner: '阿里云-能耗云等（Energy Expert and so on）',
    //   dataSource: '',
    //   releaseTime: '',
    //   institution: 'Console',
    //   updateTime: 1679305691000,
    //   registerTime: 1659789101000,
    //   state: '1',
    //   editRight: false,
    //   action: null,
    //   institutionName: 'Console',
    //   factoryId: null,
    //   factoryType: null,
    //   pageSize: null,
    //   currentPage: null,
    //   pages: null,
    //   searchName: null,
    //   requestPage: null,
    //   displayStandardOrNot: null,
    //   displayRank: 1,
    // },
    // {
    //   datasetId: '59dd6146-a2ad-4b83-bda1-b4d057ea3abc',
    //   nameAbbrEn: '11212',
    //   type: 'custom',
    //   url: null,
    //   version: null,
    //   sourceUrl: null,
    //   logoUrl: null,
    //   licenseProperty: null,
    //   useAdvice: null,
    //   copyrightOwner: null,
    //   dataSource: '',
    //   releaseTime: null,
    //   institution: 'Z-20220125-1',
    //   updateTime: 1682150617000,
    //   registerTime: 1682150617000,
    //   state: '1',
    //   editRight: true,
    //   action: null,
    //   institutionName: '浙东碳管理平台演示组织',
    //   factoryId: null,
    //   factoryType: null,
    //   pageSize: null,
    //   currentPage: null,
    //   pages: null,
    //   searchName: null,
    //   requestPage: null,
    //   displayStandardOrNot: null,
    //   displayRank: 0,
    // },
  ],
  scoreRange: null,
  minScore: null,
  maxScore: null,
  questionScoreSum: null,
})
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
