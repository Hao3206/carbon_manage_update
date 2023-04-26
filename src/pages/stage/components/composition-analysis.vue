<template>
  <el-dialog
    title="构成分析"
    v-model="showDialog"
    width="90%"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div
      class="main"
      :class="tepClasses[lIndex % 3]"
      v-for="(list, lIndex) in listData"
      :key="lIndex"
    >
      <div class="header">
        <div class="c-toggle">
          <el-icon @click="list.show = !list.show">
            <ArrowDown v-if="list.show" />
            <ArrowRight v-if="!list.show" />
          </el-icon>
        </div>
        范围{{ chineseNums[lIndex] }}：碳排总量 碳排总量
        {{ list.total }}tCO₂e,占比 {{ list.percent }}%
      </div>
      <div
        class="box"
        v-for="(item, index) in list.datas"
        :key="index"
        v-show="list.show"
      >
        <div class="sub-header">
          <div class="label">
            <div class="c-toggle" @click="item.show = !item.show">
              {{ item.show ? '-' : '+' }}
            </div>
            {{ item.label }}
          </div>
          <div class="data">
            <span class="pr30">
              <i class="label">碳排总量</i>
              {{item.total}} tCO₂e
            </span>
            <span class="c-progress pt15">
              <el-progress
                :color="tepProgressColors[lIndex % 3][0]"
                style="width: 187px"
                :percentage="item.percent"
              />
            </span>
          </div>
        </div>
        <div v-show="item.show">
          <el-table border :data="item.tableData" style="width: 100%">
            <el-table-column prop="name" label="设施/活动名称" />
            <el-table-column prop="from" label="排放源" />
            <el-table-column label="数据类型" :show-overflow-tooltip="true">
              <template #default="scope">
                {{ scope.row.dataType == 1 ? '原始数据' : '碳排数据' }}
              </template>
            </el-table-column>
            <el-table-column prop="dataNum" label="碳排放量/tCO₂e" />
            <el-table-column prop="percent" label="碳排占比" width="256">
              <template #default="scope">
                <el-progress
                  style="width: 187px"
                  :color="tepProgressColors[lIndex % 3][1]"
                  :percentage="((scope.row.dataNum / 7257.53) * 100).toFixed(2)"
                />
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>
    <!-- <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">关 闭</el-button>
        <el-button type="primary" @click="confirm()">确 定</el-button>
      </span>
    </template> -->
  </el-dialog>
</template>
<script setup>
import {
  defineProps,
  defineEmits,
  watch,
  ref,
  reactive,
  getCurrentInstance,
} from 'vue'
const { proxy } = getCurrentInstance()
const tepClasses = proxy.constants.tepClasses
const tepProgressColors = proxy.constants.tepProgressColors
const props = defineProps({
  show: {
    type: Boolean,
  },
})
const chineseNums = ['一', '二', '三']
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

const listData = reactive([
  {
    total: 203.15,
    percent: 2.8,
    datas: [
      {
        id: 51,
        label: '逸散排放',
        percent: 0.22,
        total: 16.05,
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
        percent: 0.13,
        total: 9.87,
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
        percent: 1.16,
        total: 33.21,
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
        percent: 1.99,
        total: 144.02,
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
        percent: 28.22,
        total: 2047.80,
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
        percent: 8.78,
        total: 637.34,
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
        percent: 0.07,
        total: 5.10,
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
        percent: 10.22,
        total: 741.93,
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
        percent: 49.91,
        total: 3622.19,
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

// watch(source, (newValue, oldValue) => {
//   // 立即执行，且当 `source` 改变时再次执行
// }, { immediate: true })
// const message = ref("hello")
// watchEffect(
//   (onInvalidate) => {
//     //使用这个函数的时候会执行一次里边的代码,因为这里打印了message.value
//     //message是ref响应式变量
//     //所以后续检测到message值的变化，就会再次执行effect里边的代码
//     console.log('message 被修改了', message.value)
//     //如果是下边这种情况，没有message.value
//     //那么只会在注册effect的时候执行一次，后续不再执行
//     // console.log("这次没有message被修改了")
//     onInvalidate(() => {
//       //当组件失效，watchEffect被主动停止或者副作用即将重新执行时，这个函数会执行
//     })
//   },
//   {
//     flush: 'post', //在组件更新后触发，这样你就可以访问更新的 DOM。
//     // flush: 'pre',//默认值，在组件更新前触发
//     // flush: 'sync',//同步触发，低效
//   }
// )
</script>
<style lang="scss" scoped>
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
        color: #191d23;
        display: flex;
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
