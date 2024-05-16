<template>
  <div>
    <div class="c-page-title">
      <div class="flex-c">
        <div class="c-back" @click="goToList">
          <el-icon><Back /></el-icon>
        </div>
        {{table_name}}
      </div>
      <div>
        <el-button>
          <i class="iconfont icon-zuji f14 mr5"></i>
          从产品碳足迹生成因子
        </el-button>
        <el-button>批量导入因子</el-button>
        <el-button type="primary" :icon="Plus" @click="goToDetail">
          新增因子
        </el-button>
      </div>
    </div>
    <div class="filters-wrap">
      <div class="filters">
        <div class="cell">
          <div class="label">因子名称</div>
          <div class="fill">
            <el-input v-model="filters.name" placeholder="请输入"></el-input>
          </div>
        </div>
        <div class="cell">
          <div class="label">因子单位</div>
          <div class="fill">
            <el-input v-model="filters.unit" placeholder="请输入"></el-input>
          </div>
        </div>
        <div class="cell">
          <div class="label">产品大类</div>
          <div class="fill">
            <el-input v-model="filters.model1" placeholder="请输入"></el-input>
          </div>
        </div>
      </div>
      <div class="filters">
        <div class="cell">
          <div class="label">产品1级分类</div>
          <div class="fill">
            <el-input v-model="filters.model2" placeholder="请输入"></el-input>
          </div>
        </div>
        <div class="cell">
          <div class="label">产品2级分类</div>
          <div class="fill">
            <el-input v-model="filters.model3" placeholder="请输入"></el-input>
          </div>
        </div>
        <div class="cell">
          <div class="label">产品3级分类</div>
          <div class="fill">
            <el-input v-model="filters.model4" placeholder="请输入"></el-input>
          </div>
        </div>
      </div>
      <div class="filters">
        <div class="cell">
          <div class="fill">
            <el-button @click="resetFields">重置</el-button>
            <el-button type="primary" @click="getFactors">查询</el-button>
          </div>
        </div>
      </div>
    </div>
    <div class="c-card mt20">
      <div class="title">全部因子库</div>
      <div class="list pt20">
        <el-table
          :data="tableData.records"
          border
          style="width: 100%"
          :row-class-name="tableRowClassName"
        >
          <el-table-column
            :show-overflow-tooltip="true"
            prop="name"
            label="名称"
            width="180"
          />
          <el-table-column
            prop="model1"
            label="产品大类"
            width="180"
          ></el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            prop="model2"
            label="产品1级分类"
            width="120"
          />
          <el-table-column
            :show-overflow-tooltip="true"
            prop="model3"
            label="产品2级分类"
            width="220"
          />
          <el-table-column
            :show-overflow-tooltip="true"
            prop="dataSources"
            label="数据来源"
            width="220"
          />
          <el-table-column
            :show-overflow-tooltip="true"
            prop="areaTypical"
            label="适用地区"
            width="180"
          >
          </el-table-column>    
          <el-table-column
            :show-overflow-tooltip="true"
            prop="carbonValue"
            label="数值"
            width="180"
          >
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            prop="functionalUnit"
            label="因子单位"
            width="180"
          >
          </el-table-column>
          <el-table-column label="操作">
            <template #default="scope">
              <el-link class="mr20" type="success" @click="goToDetail"
                >详情</el-link
              >
              <!-- <el-link class="mr20" type="success">基本信息</el-link> -->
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
            :total="tableData.totalPages"
            :page-size="20"
            @current-change="getFactors"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, getCurrentInstance } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
const { proxy } = getCurrentInstance()
const router = useRouter()
const tableRowClassName = ({ row, rowIndex }) => {
  if (rowIndex % 2 == 0) {
    return 'bg-lightgreen'
  } else {
    return ''
  }
}
const goToList = () => {
  router.push({
    name: 'factor',
  })
}
const goToDetail = () => {
  router.push({
    name: 'factorFactorDetail',
  })
}
const resetFields = () => {
  filters.value = {
    name: '',
    unit: '',
    model1: '',
    model2: '',
    model3: '',
    model4: '',
  }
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
  records: [],
  pagination: {
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 0,
  },
})
const filters = ref({
  name: '',
  unit: '',
  model1: '',
  model2: '',
  model3: '',
  model4: '',
})
filters.value.carbon_library_id = router.currentRoute.value.query.id
const table_name = router.currentRoute.value.query.nameAbbrEn
const getFactors = async (page) => {
  console.log(table_name)
  let res = await proxy.api.examine.getFactorsList({
    ...filters.value,
    page,
    limit: 10,
  })
  if (res.code == 200) {
    tableData.value = res.data
  }
}
getFactors(1)
</script>
<style lang="scss" scoped>
.c-page-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.c-back {
  width: 27px;
  height: 27px;
  background: #e7e7e7;
  border-radius: 50%;
  line-height: 27px;
  text-align: center;
  margin-right: 20px;
  .el-icon {
    font-size: 20px;
  }
}
.filters-wrap {
  background: #ffffff;
  padding: 0 24px 20px;
  /* 卡片投影 */
  box-shadow: 0px 0px 8px rgba(63, 133, 107, 0.08);
  border-radius: 6px;
}
.c-card .title {
  font-size: 20px;
  line-height: 25px;
  color: #191d23;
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
</style>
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
