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
            @change="changeReport"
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
          <!-- <el-button class="ml10" :icon="Delete" @click="deleteAct"
            >删除设施/活动</el-button
          > -->
          <el-button
            class="c-button-blank"
            :icon="Plus"
            @click="openCreateAct()"
            >新增设施活动</el-button
          >
          <!-- <el-button disabled class="ml10" :icon="DocumentCopy"
            >复制模版</el-button
          >
          <el-button disabled type="primary" class="ml10" :icon="Download"
            >批量导入数据</el-button
          > -->
          <el-button
            type="primary"
            class="ml10"
            :icon="Download"
            @click="downloadReport"
            >下载报告</el-button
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
            {{ list.total || '-' }}tCO₂e，占比 {{ list.percent || '-' }}%
          </div>
        </div>
        <div
          class="box"
          v-for="(item, dIndex) in list.datas"
          :key="dIndex"
          v-show="list.show"
        >
          <div class="sub-header">
            <div class="label flex-c">
              <template v-if="item.type_id">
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
          </div>
          <!-- 新增类别 弃用-->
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
                prop="emissionSource"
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
                  {{ scope.row.status ? scope.row.status : '停用' }}
                </template>
              </el-table-column>
              <el-table-column prop="data" label="数值">
                <template #default="scope">
                  <el-popover
                    placement="bottom"
                    :width="310"
                    :visible="scope.row.visible"
                    trigger="click"
                  >
                    <template #reference>
                      <div
                        class="select-month"
                        @click.stop="
                          openSetData(
                            lIndex,
                            dIndex,
                            scope.$index,
                            scope.row.activity_id
                          )
                        "
                      >
                        {{
                          scope.row.value !== null &&
                          scope.row.value !== undefined
                            ? scope.row.value
                            : '数值'
                        }}
                        <el-icon><ArrowDown /></el-icon>
                      </div>
                    </template>
                    <!-- <div class="popup">
                      <div class="title">
                        <el-icon>
                          <ArrowLeftBold />
                        </el-icon>
                        每月明细
                        <el-icon>
                          <ArrowRightBold />
                        </el-icon>
                      </div>
                      <ul class="c-monthes">
                        <li
                          v-for="(item, index) in curDataItem.values"
                          :key="item.id"
                        >
                          {{ index }}月
                          <el-input
                            readonly
                            size="small"
                            class="w86"
                            :value="item"
                            type="number"
                            placeholder=""
                          />
                        </li>
                      </ul>
                    </div> -->
                    <!-- <div class="nodata" v-else>暂无明细数据</div> -->
                  </el-popover>
                </template>
              </el-table-column>
              <el-table-column prop="dataUnit" label="数据单位" />
              <el-table-column label="修改时间" width="256">
                <template #default="scope">{{ scope.row.updateTime }}</template>
              </el-table-column>
              <el-table-column label="操作">
                <template #default="scope">
                  <div class="flex-l">
                    <!-- 编辑设施活动 -->
                    <div
                      class="edit-icon"
                      @click="openEditAct(lIndex, dIndex, scope.$index)"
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
    :reportId="reportId"
    :editType="editType"
    :activity_id="curActItem.activity_id"
    @close="cancelAct"
    @confirm="saveAct"
  ></createActVue>
  <!-- 新增报告 -->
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
const chineseNums = ['一', '二', '三']
const reportId = ref('')
const tepClasses = proxy.constants.tepClasses
let listData = reactive([])
const changeReport = (v) => {
  // console.log(v)
  reportId.value = v
  getListData()
}
const getListData = async () => {
  let res = await proxy.api.examine.getActivivties(reportId.value)
  if (res.code == 200) {
    if (Object.prototype.toString.apply(res.data) == '[object Array]') {
      res.data.forEach((lItem) => {
        lItem.show = true
        lItem.datas.forEach((ditem) => {
          ditem.show = true
        })
      })
      Object.assign(listData, res.data)
      console.log(listData)
    }
  }
}
/**报告相关 */
const reportsOptions = ref([])
const getAllReports = async () => {
  let res = await proxy.api.examine.getAllReports()
  if (res.code == 200) {
    // console.log(res.data)
    reportsOptions.value = res.data ? res.data : []
    try {
      reportId.value = res.data[0].report_id
      getListData()
    } catch (e) {}
  }
}
getAllReports()
// 下载报告
const downloadReport = async () => {
  proxy.api.examine.downloadReport(reportId.value).then((res) => {
    var blob = res
    window.URL = window.URL || window.webkitURL
    var url = window.URL.createObjectURL(blob)
    // var reader = new FileReader();
    // reader.readAsDataURL(blob); // 转换为base64，可以直接放入a标签href
    // reader.onload = function (e) {
    //   a.href = e.target.result
    // }
    // 转换完成后创建a标签下载
    var a = document.createElement('a')
    a.download = '报告.docx'
    a.href = url
    document.body.append(a)
    a.click()
    document.body.removeChild(a)
  })
}
/**存储打开弹窗关联的数据 */
const monthDatas = reactive({
  row: 0,
  index: 0,
  sindex: 0,
  activity_id: '',
  curIndex: 0, //当前数据index
})

const curDataItem = ref({})
const actDataItems = ref([])
const getActDataItems = async (index, id) => {
  curDataItem.value = { name: '明细数据', values: { 1: '3', 2: '4' } }
  actDataItems.value = []
  let res = await proxy.api.examine.getOneActivity(index, id)
  if (res.code == 200) {
    actDataItems.value = res.data
    console.log(curDataItem.values)
    try {
      curDataItem.values = res.data.data_items[0].values
      curDataItem.name = 'test'
      console.log('44444')
      console.log(curDataItem.values)
    } catch (e) {}
  }
}

/**打开设置数据弹窗 */
const openSetData = (row, index, sindex, activity_id) => {
  //getActDataItems(activity_id)
  console.log('55555')
  console.log(listData)
  curDataItem.value = listData[row].datas[index].tableData[sindex]

  //listData[row].datas[index].tableData[sindex].values = {"1":"3","2":"4"}
  //curDataItem = {"1":"3","2":"4"}
  // curDataItem.name.value = "test1"
  //console.log("6666666")
  //console.log(curDataItem)
  if (listData[row].datas[index].tableData[sindex].status == 0) return
  monthDatas.row = row
  monthDatas.index = index
  monthDatas.sindex = sindex
  monthDatas.activity_id = activity_id

  console.log(monthDatas)
  console.log(listData[row].datas[index].tableData[sindex])

  listData[row].datas[index].tableData[sindex].visible =
    !listData[row].datas[index].tableData[sindex].visible
  //getActDataItems(activity_id)
}
const changeDataItem = (type) => {
  let ln = actDataItems.value.dataItems.length
  // 更新月份信息
  if (type == 0) {
    if (monthDatas.curIndex > 0) {
      monthDatas.curIndex = monthDatas.curIndex - 1
    }
  } else {
    if (monthDatas.curIndex < ln - 1)
      monthDatas.curIndex = monthDatas.curIndex + 1
  }
  curDataItem.value = actDataItems.value.dataItems[monthDatas.curIndex]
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
let editType = ref('create')
const showCreateAct = ref(false)
const openCreateAct = () => {
  editType.value = 'create'
  showCreateAct.value = true
}

const cancelAct = () => {
  showCreateAct.value = false
}
const saveAct = async (data) => {
  if (editType.value == 'create') {
    let res = await proxy.api.examine.addActivity({
      ...data,
      report_id: reportId.value,
    })
    if (res.code == 200) {
      ElMessage({
        type: 'success',
        message: res.message,
      })
      getListData()
      cancelAct()
    } else {
      ElMessage({
        type: 'warning',
        message: res.message,
      })
    }
  } else {
    let res = await proxy.api.examine.updateActivity(
      curActItem.value.activity_id,
      {
        ...data,
        report_id: reportId.value,
      }
    )
    if (res.code == 200) {
      ElMessage({
        type: 'success',
        message: res.message,
      })
      getListData()
      cancelAct()
    } else {
      ElMessage({
        type: 'warning',
        message: res.message,
      })
    }
  }
  // showCreateAct.value = false
}
// 编辑设施活动
const curActItem = ref({})
const openEditAct = (lIndex, dIndex, tIndex) => {
  let item = listData[lIndex].datas[dIndex].tableData[tIndex]
  curActItem.value = item
  editType.value = 'edit'
  showCreateAct.value = true
  monthDatas.row = lIndex
  monthDatas.index = dIndex
}
// 删除活动
const delAct = async (activity_id) => {
  let res = await proxy.api.examine.deleteActivity(reportId.value, activity_id)
  if (res.code == 200) {
    ElMessage({
      type: 'success',
      message: '删除成功',
    })
    getListData()
  }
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
        delAct(item.activity_id)
        // listData[lIndex].datas[dIndex].tableData.splice(index, 1)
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
// 批量删除，暂时不做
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

/**新增报告 */
const showCreateExamine = ref(false)
const openCreateExamine = () => {
  showCreateExamine.value = true
}
const cancelExamine = () => {
  showCreateExamine.value = false
}
const saveExamine = (data) => {
  getAllReports()
  showCreateExamine.value = false
}

/**新增类别 */
/**
 * @Deprecated
 * @param {*} lIndex
 */
// const createCat = (lIndex) => {
//   listData[lIndex].datas.push({
//     datas: [
//       {
//         label: '外购工业气体',
//         tableData: [],
//         show: true,
//       },
//     ],
//     show: true,
//   })
// }
// const nameOptions = [
//   { value: 1, title: '乘用车' },
//   { value: 2, title: '面包车、皮卡车和SUV' },
//   { value: 3, title: '重型车辆' },
//   { value: 4, title: '组合式卡车' },
//   { value: 4, title: '公共汽车' },
//   { value: 4, title: '施工设备' },
//   { value: 4, title: '农业设备' },
//   { value: 4, title: '叉车' },
// ]
// const deleteCat = (lIndex, dIndex) => {
//   ElMessageBox.confirm('确认删除吗？', 'Warning', {
//     confirmButtonText: '确认',
//     cancelButtonText: '取消',
//     type: 'warning',
//   })
//     .then(() => {
//       ElMessage({
//         type: 'success',
//         message: '删除成功',
//       })
//       listData[lIndex].datas.splice(dIndex, 1)
//     })
//     .catch(() => {
//       ElMessage({
//         type: 'info',
//         message: '删除已取消',
//       })
//     })
// }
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
    height: 380px;
    overflow: auto;
    padding-top: 20px;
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
.nodata {
  display: flex;
  height: 100px;
  justify-content: center;
  align-items: center;
}
</style>
