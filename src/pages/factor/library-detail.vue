<template>
  <div>
    <div class="c-page-title">
      <div class="flex-c">
        <div class="c-back" @click="goToList">
          <el-icon><Back /></el-icon>
        </div>
        CPCD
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
            <el-input
              v-model="filters.productName"
              placeholder="请输入"
            ></el-input>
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
            <el-input
              v-model="filters.productCategory"
              placeholder="请输入"
            ></el-input>
          </div>
        </div>
      </div>
      <div class="filters">
        <div class="cell">
          <div class="label">产品1级分类</div>
          <div class="fill">
            <el-input
              v-model="filters.firstClass"
              placeholder="请输入"
            ></el-input>
          </div>
        </div>
        <div class="cell">
          <div class="label">产品2级分类</div>
          <div class="fill">
            <el-input
              v-model="filters.secondClass"
              placeholder="请输入"
            ></el-input>
          </div>
        </div>
        <div class="cell">
          <div class="label">产品3级分类</div>
          <div class="fill">
            <el-input
              v-model="filters.thirdClass"
              placeholder="请输入"
            ></el-input>
          </div>
        </div>
      </div>
      <div class="filters">
        <div class="cell">
          <div class="fill">
            <el-button @click="resetFields">重置</el-button>
            <el-button type="primary" @click="search">查询</el-button>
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
            prop="productName"
            label="因子库名称"
            width="180"
          />
          <el-table-column
            prop="productCategory"
            label="产品大类"
            width="180"
          ></el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            prop="firstClass"
            label="产品1级分类"
            width="120"
          />
          <el-table-column
            :show-overflow-tooltip="true"
            prop="secondClass"
            label="产品2级分类"
            width="220"
          />
          <el-table-column
            :show-overflow-tooltip="true"
            prop="thirdClass"
            label="产品3级分类"
            width="220"
          />
          <el-table-column
            :show-overflow-tooltip="true"
            prop="area"
            label="适用地区"
            width="180"
          >
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            prop="unit"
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
            :total="900"
            :page-size="20"
            :current-page="curPage"
            @current-change="handleCurrentChange"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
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
const filters = ref({
  productName: '',
  unit: '',
  productCategory: '',
  firstClass: '',
  secondClass: '',
  thirdClass: '',
})
const resetFields = () => {
  filters.value = {
    productName: '',
    unit: '',
    productCategory: '',
    firstClass: '',
    secondClass: '',
    thirdClass: '',
  }
}
const search = () => {}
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
const curPage = ref(1)
const handleCurrentChange = (page) => {
  curPage.value = page
}
const tableData = ref({
  records: [
    {
      productName:
        '聚碳酸酯(polycarbonate)合成树脂（synthetic resin）高分子化学品（Polymer chemicals ）工业Industrial products',
      unit: 'kg',
      productCategory: '工业Industrial products',
      firstClass: '高分子化学品（Polymer chemicals ）',
      secondClass: '合成树脂（synthetic resin）',
      thirdClass: '聚碳酸酯(polycarbonate)',
      area: '中国',
    },
    {
      productName:
        '轻轨（Light rail and tram）铁路（商旅） （Railway (Business Travel)）商旅(Business travel)交通Transportation',
      unit: 'Person*km',
      productCategory: '交通Transportation',
      firstClass: '合成树脂（synthetic resin）',
      secondClass: '铁路（商旅） （Railway (Business Travel)）',
      thirdClass: '聚碳酸酯(polycarbonate)',
      area: '中国',
    },
    {
      productName:
        '苹果，13代专业版手机512G内存 （Apple，iPhone 13 Pro -128G）手机（mobile phone）电器（Household appliances）生活Household products',
      unit: '	Item(s)',
      productCategory: '生活Household products',
      firstClass: '电器（Household appliances）',
      secondClass: '手机（mobile phone）',
      thirdClass: '苹果，13代专业版手机',
      area: '中国',
    },
    {
      productName:
        '小功率电机（Low -power machine）电动机 （Electric motor）电气机械及器材（Electrical machinery and equipment） 工业Industrial products',
      unit: 'Item(s)',
      productCategory: '工业Industrial products',
      firstClass: '电气机械及器材（Electrical machinery and equipment）',
      secondClass: '电动机 （Electric motor）',
      thirdClass: '小功率电机（Low -power machine',
      area: '中国',
    },
    {
      productName:
        '新西兰天然无水奶油（18kg）(New Zealand Natural Anhydrous Cream (18kg))奶油 （Cream）乳制品（Milk)食品Food',
      unit: 'unit',
      productCategory: '食品Food',
      firstClass: '乳制品（Milk)',
      secondClass: '奶油 （Cream）',
      thirdClass:
        '新西兰天然无水奶油（18kg）(New Zealand Natural Anhydrous Cream (18kg))',
      area: '中国',
    },
  ],
})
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
