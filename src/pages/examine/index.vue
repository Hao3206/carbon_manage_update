<template>
  <div @click="closePopover">
    <div class="c-page-title">组织碳盘查</div>
    <div class="c-container">
      <div class="filters">
        <div class="flex-bt">
          <span class="title pr20">选择报告</span>
          <el-select
            class="w280"
            v-model="reportId"
            placeholder="请选择碳盘查标准"
          >
            <el-option
              v-for="item in reportsOptions"
              :key="item.report_id"
              :label="item.report_name"
              :value="item.report_id"
            />
          </el-select>
          <el-button class="ml10" :icon="Plus" @click="openCreateExamine"
            >新增碳排查报告</el-button
          >
        </div>
        <div>
          <el-button class="ml10" :icon="Delete" @click="deleteAct"
            >删除设施/活动</el-button
          >
          <el-button disabled class="ml10" :icon="DocumentCopy"
            >复制模版</el-button
          >
          <el-button disabled type="primary" class="ml10" :icon="Download"
            >批量导入数据</el-button
          >
        </div>
      </div>
      <div
        class="main"
        :class="tepClasses[lIndex % 3]"
        v-for="(list, lIndex) in listData"
        :key="lIndex"
      >
        <div class="header pr15">
          <div class="flex-l">
            <div class="c-toggle">
              <el-icon @click="list.show = !list.show">
                <ArrowDown v-if="list.show" />
                <ArrowRight v-if="!list.show" />
              </el-icon>
            </div>
            范围{{ chineseNums[lIndex] }}：碳排总量 碳排总量
            {{ list.total }}tCO₂e，占比 {{ list.percent }}%
          </div>
          <el-button
            size="small"
            class="c-button-blank"
            :icon="Plus"
            @click="createCat(lIndex)"
            >新增类别</el-button
          >
        </div>
        <div
          class="box"
          v-for="(item, dIndex) in list.datas"
          :key="dIndex"
          v-show="list.show"
        >
          <div class="sub-header">
            <div class="label flex-c">
              <template v-if="item.id">
                {{ item.label }}
              </template>
              <template v-else>
                <el-select
                  class="w280 mr10"
                  v-model="item.label"
                  placeholder="请选择设施/活动名称"
                >
                  <el-option
                    v-for="item in nameOptions"
                    :key="item.value"
                    :label="item.title"
                    :value="item.value"
                  />
                </el-select>
                <el-icon @click="deleteCat(lIndex, dIndex)"><Delete /></el-icon>
              </template>
            </div>
            <div
              class="data pr15"
              @click="openCreateAct(lIndex, dIndex, item.tableData)"
            >
              <el-icon class="mr5"><CirclePlus /></el-icon>
              新增设施活动
            </div>
          </div>
          <div v-show="item.show">
            <el-table
              border
              :data="item.tableData"
              style="width: 100%"
              :row-class-name="tableRowClassName"
              @selection-change="
                (v) => {
                  handleSelectionChange(v, lIndex, dIndex)
                }
              "
            >
              <el-table-column type="selection" width="55" />
              <el-table-column
                prop="name"
                :show-overflow-tooltip="true"
                label="设施/活动名称"
              />
              <el-table-column
                prop="from"
                :show-overflow-tooltip="true"
                label="排放源"
                width="140"
              />
              <el-table-column label="状态">
                <template #default="scope">
                  <div
                    class="circle-icon"
                    :class="scope.row.status == 0 ? 'stop' : ''"
                  ></div>
                  {{ scope.row.status == 1 ? '生效' : '停用' }}
                </template>
              </el-table-column>
              <el-table-column label="数据类型" :show-overflow-tooltip="true">
                <template #default="scope">
                  {{ scope.row.dataType == 1 ? '原始数据' : '碳排数据' }}
                </template>
              </el-table-column>
              <el-table-column prop="data" label="数值">
                <template #default="scope">
                  <el-popover
                    placement="bottom"
                    :width="310"
                    :visible="scope.row.visible"
                  >
                    <template #reference>
                      <div
                        class="select-month"
                        @click.stop="openSetData(lIndex, dIndex, scope.$index)"
                      >
                        {{ scope.row.dataNum ? scope.row.dataNum : '月份'
                        }}<el-icon><ArrowDown /></el-icon>
                      </div>
                    </template>
                    <div class="popup">
                      <div class="title">
                        <el-icon>
                          <ArrowLeftBold @click="changeYear(0)" />
                        </el-icon>
                        {{ curYear }}
                        <el-icon>
                          <ArrowRightBold @click="changeYear(1)" />
                        </el-icon>
                      </div>
                      <ul class="c-monthes">
                        <li v-for="item in dataList.monthes" :key="item.id">
                          <el-checkbox class="round" v-model="item.checked">{{
                            item.label
                          }}</el-checkbox>
                          <el-input
                            size="small"
                            class="w86"
                            v-model="item.value"
                            type="number"
                            placeholder=""
                          />
                        </li>
                      </ul>
                      <div class="flex-r pt20 pb20 pr30">
                        <el-button @click="cancelDatas" class="mr10"
                          >取消</el-button
                        >
                        <el-button @click="saveDatas" class="c-button-blank"
                          >保存</el-button
                        >
                      </div>
                    </div>
                  </el-popover>
                </template>
              </el-table-column>
              <el-table-column prop="dataUnit" label="数据单位" />
              <el-table-column prop="factor" label="因子">
                <template #default="scope"> - </template>
              </el-table-column>
              <el-table-column label="修改时间" width="256">
                <template #default="scope"> 2023-03-22 16:11:24 </template>
              </el-table-column>
              <el-table-column label="操作">
                <template #default="scope">
                  <div class="flex-l">
                    <!-- 编辑设施活动 -->
                    <div
                      class="edit-icon"
                      @click="openCreateAct(lIndex, dIndex, item.tableData)"
                    ></div>
                    <div class="ml30">
                      <el-dropdown
                        @command="
                          (command) =>
                            handleCommand(command, lIndex, dIndex, scope.$index)
                        "
                      >
                        <span class="el-dropdown-link">
                          <el-icon style="color: #474c54"
                            ><MoreFilled
                          /></el-icon>
                        </span>
                        <template #dropdown>
                          <el-dropdown-menu>
                            <el-dropdown-item
                              v-if="scope.row.status == 1"
                              command="stop"
                              >停用</el-dropdown-item
                            >
                            <el-dropdown-item v-else command="open"
                              >启用</el-dropdown-item
                            >
                            <el-dropdown-item command="del"
                              >删除</el-dropdown-item
                            >
                          </el-dropdown-menu>
                        </template>
                      </el-dropdown>
                    </div>
                  </div>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
    </div>
  </div>
  <createActVue
    :show="showCreateAct"
    @close="cancelAct"
    @confirm="saveAct"
  ></createActVue>
  <createExamineVue
    :show="showCreateExamine"
    @close="cancelExamine"
    @confirm="saveExamine"
  ></createExamineVue>
</template>

<script setup>
import { ref, reactive, getCurrentInstance } from 'vue'
import { Plus, Delete, DocumentCopy, Download } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
const { proxy } = getCurrentInstance()
// name: '', //设施活动名称
//   emissionSource: '', //排放源
//   dataType: '', //数据类型
//   unit: 1, //单位
//   dataUnit: 5, //数据单位
//   dataOrigin: '', //数据来源
//   dataDesc: '', //数据说明
//   factorData: '', //因子
//   isCal: false, //是否计算公式
//   factorDesc: '', //因子说明
const chineseNums = ['一', '二', '三']
const tepClasses = proxy.constants.tepClasses
const listData = reactive([
  {
    total: 203.15,
    percent: 2.8,
    datas: [
      {
        id: 51,
        label: '逸散排放',
        tableData: [
          {
            id: 1,
            name: '污水处理站',
            from: 'CH\u2084',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 9.8436,
          },
          {
            id: 2,
            name: '化粪池',
            from: 'CH₄',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 6.209,
          },
        ],
        show: true,
      },
      {
        id: 80,
        label: '制冷/空调设备',
        tableData: [
          {
            id: 87,
            name: 'A区办公区空调',
            from: 'R22',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 1.3082,
          },
          {
            id: 88,
            name: 'A区生产区空调',
            from: 'R410A',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 1.9845,
          },
          {
            id: 89,
            name: 'A区生活区空调',
            from: 'R32',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 1.5425,
          },
          {
            id: 90,
            name: 'B区办公区空调',
            from: 'R22',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 1.8642,
          },
          {
            id: 91,
            name: 'B区生产区空调',
            from: 'R410A',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 1.5425,
          },
          {
            id: 92,
            name: 'B区生活区空调',
            from: 'R22',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 1.6258,
          },
          {
            id: 93,
            name: '二氧化碳灭火器',
            from: 'CO₂',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 0.00032,
          },
        ],
        show: true,
      },
      {
        id: 94,
        label: '固定排放源',
        tableData: [
          {
            id: 95,
            name: 'A区食堂燃气灶',
            from: 'CO₂、CH₄、N₂O',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 13.4141,
          },
          {
            id: 96,
            name: 'B区食堂燃气灶',
            from: 'CO₂、CH₄、N₂O',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 12.1245,
          },
          {
            id: 97,
            name: '柴油发电机',
            from: 'CO₂、CH₄、N₂O',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 7.674,
          },
        ],
        show: true,
      },
      {
        id: 98,
        label: '移动排放源',
        tableData: [
          {
            id: 99,
            name: '叉车',
            from: 'CO₂、CH₄、N₂O',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 16.1813,
          },
          {
            id: 100,
            name: '公务车汽油燃烧排放',
            from: 'CO₂、CH₄、N₂O',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 54.8914,
          },
          {
            id: 101,
            name: '员工通勤汽油燃烧排放',
            from: 'CO₂、CH₄、N₂O',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 72.9469,
          },
        ],
        show: true,
      },
    ],
    show: true,
  },
  {
    total: 2685.14,
    percent: 37.0,
    datas: [
      {
        id: 53,
        label: '净外购电力',
        tableData: [
          {
            id: 4,
            name: '用电设备',
            from: 'CO₂',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 2047.799,
          },
        ],
        show: true,
      },
      {
        id: 54,
        label: '净外购热力',
        tableData: [
          {
            id: 6,
            name: '蒸汽烘干设备',
            from: 'CO₂',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 637.3437,
          },
        ],
        show: true,
      },
    ],
    show: true,
  },
  {
    total: 4369.24,
    percent: 60.2,
    datas: [
      {
        id: 55,
        label: '上游运输和配送',
        tableData: [
          {
            id: 7,
            name: '原材料运输汽油燃烧排放',
            from: 'CO₂、CH₄、N₂O',
            dataUnit: 'gCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 5.1072,
          },
        ],
        show: true,
      },
      {
        id: 56,
        label: '运营中产生的废弃物',
        tableData: [
          {
            id: 9,
            name: '委外处置的废弃物排放',
            from: 'CO₂',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 734.0094,
          },
          {
            id: 9,
            name: '生活垃圾处置排放',
            from: 'CO₂',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 7.9256,
          },
        ],
        show: true,
      },
      {
        id: 56,
        label: '采购的货物和服务',
        tableData: [
          {
            id: 9,
            name: '原材料排放',
            from: 'CO₂',
            dataUnit: 'tCO₂e',
            percent: 40,
            status: 1,
            visible: false,
            dataType: 2,
            dataNum: 3622.1963,
          },
        ],
        show: true,
      },
    ],
    show: true,
  },
])
/**报告相关 */
const reportId = ref('')
const reportsOptions = ref([])
const getAllReports = async () => {
  let res = await proxy.api.examine.getAllReports()
  if (res.code == 200) {
    console.log(res.data)
    reportsOptions.value = res.data ? res.data : []
  }
}
getAllReports()

// 设置数据的弹窗数据
let baseMonthes = [
  {
    id: 1,
    label: '一月',
    value: 0,
    checked: false,
  },
  {
    id: 2,
    label: '二月',
    value: 0,
    checked: false,
  },
  {
    id: 3,
    label: '三月',
    value: 0,
    checked: false,
  },
  {
    id: 4,
    label: '四月',
    value: 0,
    checked: false,
  },
  {
    id: 5,
    label: '五月',
    value: 0,
    checked: false,
  },
  {
    id: 6,
    label: '六月',
    value: 0,
    checked: false,
  },
  {
    id: 7,
    label: '七月',
    value: 0,
    checked: false,
  },
  {
    id: 8,
    label: '八月',
    value: 0,
    checked: false,
  },
  {
    id: 9,
    label: '九月',
    value: 0,
    checked: false,
  },
  {
    id: 10,
    label: '十月',
    value: 0,
    checked: false,
  },
  {
    id: 11,
    label: '十一月',
    value: 0,
    checked: false,
  },
  {
    id: 12,
    label: '十二月',
    value: 0,
    checked: false,
  },
]
const dataList = ref({
  total: 111436,
  monthes: JSON.parse(JSON.stringify(baseMonthes)),
})
let nowYear = new Date().getFullYear()
const curYear = ref(nowYear)
const updateMonthes = () => {
  // 接口拿新数据
  dataList.value.monthes = JSON.parse(JSON.stringify(baseMonthes))
}

/**存储打开弹窗关联的数据 */
const monthDatas = reactive({
  row: 0,
  index: 0,
  sindex: 0,
})

/**打开设置数据弹窗 */
const openSetData = (row, index, sindex) => {
  if (listData[row].datas[index].tableData[sindex].status == 0) return
  monthDatas.row = row
  monthDatas.index = index
  monthDatas.sindex = sindex
  console.log(
    '设置月份数据indexs',
    index,
    sindex,
    listData[row].datas[index].tableData[sindex].visible
  )
  listData[row].datas[index].tableData[sindex].visible =
    !listData[row].datas[index].tableData[sindex].visible
}
const changeYear = (type) => {
  // 更新月份信息
  updateMonthes()
  if (type == 0) {
    curYear.value = curYear.value > 2000 ? curYear.value - 1 : curYear.value
  } else {
    if (curYear.value < nowYear) curYear.value = curYear.value + 1
  }
}
/**取消保存数据 */
const cancelDatas = () => {
  listData[monthDatas.row].datas[monthDatas.index].tableData[
    monthDatas.sindex
  ].visible = false
}
/**保存数据 */
const saveDatas = () => {
  listData[monthDatas.row].datas[monthDatas.index].tableData[
    monthDatas.sindex
  ].visible = false
}
const closePopover = () => {
  try {
    listData[monthDatas.row].datas[monthDatas.index].tableData[
      monthDatas.sindex
    ].visible = false
  } catch (e) {}
}

/**设置停用样式 */
const tableRowClassName = ({ row, rowIndex }) => {
  if (row.status == 0) {
    return 'cell-stop'
  } else {
    return ''
  }
}

// 新增设施活动
const showCreateAct = ref(false)
const openCreateAct = (lIndex, dIndex, item) => {
  showCreateAct.value = true
  monthDatas.row = lIndex
  monthDatas.index = dIndex
}
const cancelAct = () => {
  showCreateAct.value = false
}
const saveAct = (data) => {
  console.log(data)
  // showCreateAct.value = false
}
//操作
const handleCommand = (command, lIndex, dIndex, tIndex) => {
  let item = listData[lIndex].datas[dIndex].tableData[tIndex]
  if (command == 'stop') {
    item.status = 0
  } else if (command == 'open') {
    item.status = 1
  } else {
    // 删除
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
        listData[lIndex].datas[dIndex].tableData.splice(index, 1)
      })
      .catch(() => {
        ElMessage({
          type: 'info',
          message: '删除已取消',
        })
      })
  }
}
// 选择，删除
const allSels = ref({})
const handleSelectionChange = (list, lIndex, dIndex) => {
  allSels.value['path_' + lIndex + '_' + dIndex] = list
  console.log(allSels.value)
}
const deleteAct = () => {
  let ids = []
  for (let p in allSels.value) {
    allSels.value[p].forEach((it) => {
      ids.push(it.id)
    })
  }
  if (ids.length == 0) {
    ElMessage({
      message: '请选择设施/活动',
      type: 'warning',
    })
    return
  }
  // 请求刷新数据
  /**测试代码 start */
  listData.forEach((list) => {
    list.datas.forEach((data) => {
      if (data.tableData.length > 0) {
        for (let i = data.tableData.length - 1; i >= 0; i--) {
          let it = data.tableData[i]
          if (ids.indexOf(it.id) > -1) {
            data.tableData.splice(i, 1)
          }
        }
      }
    })
  })
  /**测试代码end */
  allSels.value = {}
}

/**新增碳排核算 */
const showCreateExamine = ref(false)
const openCreateExamine = () => {
  showCreateExamine.value = true
}
const cancelExamine = () => {
  showCreateExamine.value = false
}
const saveExamine = (data) => {
  showCreateExamine.value = false
}
/**新增类别 */
const createCat = (lIndex) => {
  listData[lIndex].datas.push({
    datas: [
      {
        label: '外购工业气体',
        tableData: [],
        show: true,
      },
    ],
    show: true,
  })
}
const nameOptions = [
  { value: 1, title: '乘用车' },
  { value: 2, title: '面包车、皮卡车和SUV' },
  { value: 3, title: '重型车辆' },
  { value: 4, title: '组合式卡车' },
  { value: 4, title: '公共汽车' },
  { value: 4, title: '施工设备' },
  { value: 4, title: '农业设备' },
  { value: 4, title: '叉车' },
]
const deleteCat = (lIndex, dIndex) => {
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
      listData[lIndex].datas.splice(dIndex, 1)
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '删除已取消',
      })
    })
}
</script>
<script>
import createActVue from './components/createAct.vue'
import createExamineVue from './components/createExamine.vue'
export default {
  components: {
    createActVue,
    createExamineVue,
  },
}
</script>
<style lang="scss" scoped>
.popup {
  width: 310px;
  background: #fff;
  // box-shadow: 0px 0px 18px rgba(45, 50, 46, 0.2);
  border-radius: 3px;
  z-index: 10;
  height: 450px;
  .title {
    display: flex;
    justify-content: space-between;
    font-weight: 600;
    font-size: 20px;
    text-align: center;
    color: #191d23;
    line-height: 60px;
    padding: 10px 30px 0 15px;
    .el-icon {
      width: 34px;
      height: 34px;
      border: 1px solid #fff;
      border-radius: 5px;
      color: #474a4f;
      margin-top: 10px;
      &:hover {
        border: 1px solid #e3e6eb;
      }
    }
  }
  .c-monthes {
    height: 310px;
    overflow: auto;
    li {
      display: flex;
      justify-content: space-between;
      padding: 10px 30px 10px 18px;
      &:hover {
        background: #c2ddcb;
      }
    }
    .w86 {
      width: 86px;
    }
  }
}
.select-month {
  display: flex;
  justify-content: space-between;
  align-items: center;
  .el-icon {
    color: #808080;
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
.yellow.main .header {
  border-top: 4px solid #ffa049;
  color: #ffa049;
  background: rgba(255, 160, 73, 0.1);
}
.blue.main .header {
  border-top: 4px solid #6f8bf2;
  color: #6f8bf2;
  background: rgba(111, 139, 242, 0.1);
}
.main {
  .edit-icon {
    width: 20px;
    height: 20px;
    background: url('@/assets/images/edit-icon.png') no-repeat 0 0/20px 20px;
  }
  margin-bottom: 24px;
  border-radius: 6px;
  overflow: hidden;
  .header {
    display: flex;
    padding: 14px;
    background: rgba(91, 187, 123, 0.1);
    border-top: 4px solid #5bbb7b;
    border-bottom: 1px solid #e3ebea;
    color: #58b17d;
    justify-content: space-between;
    .c-toggle {
      margin-top: 2px;
      .el-icon {
        color: #1f4b3f;
      }
      .el-icon svg {
        transform: scale(0.6);
      }
    }
  }
  .box {
    .sub-header {
      display: flex;
      justify-content: space-between;
      font-weight: 500;
      font-size: 14px;
      line-height: 48px;
      height: 48px;
      background: #f9f9f9;
      padding-left: 16px;

      .c-progress {
        width: 245px;
      }
      .label {
        display: flex;
        color: #191d23;
      }
      .data {
        color: #1f4b3f;
        display: flex;
        align-items: center;
        font-weight: 400;
        font-size: 12px;
        .el-icon {
          font-size: 16px;
        }
        .label {
          display: inline;
          color: #808080;
        }
      }
    }
  }
  .unit {
    font-size: 12px;
    line-height: 25px;
    color: rgba(128, 128, 128, 0.8);
    padding-left: 10px;
  }
}
.c-toggle {
  width: 16px;
  line-height: 14px;
  height: 16px;
  text-align: center;
  color: #1f4b3f;
  background: #ffffff;
  border: 1px solid #d1d5dc;
  border-radius: 3px;
  margin-top: 15px;
  margin-right: 10px;
}
</style>

<style lang="scss" scoped>
.c-container {
  padding: 0 22px 30px;
  background: #ffffff;
  box-shadow: 0px 0px 8px rgba(63, 133, 107, 0.08);
  border-radius: 6px;
  .filters {
    display: flex;
    padding: 20px 0;
    line-height: 30px;
    justify-content: space-between;
    .title {
      font-size: 20px;
      display: flex;
      color: #191d23;
    }
  }
}
.warning-row {
  background: red;
}
</style>
