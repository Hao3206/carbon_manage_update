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
        {{ list.total || '-' }}tCO₂e，占比 {{ list.percent || '-' }}%
      </div>
      <div
        class="box"
        v-for="(item, dIndex) in list.datas"
        :key="dIndex"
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
              {{item.percent}} tCO₂e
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
            <el-table-column prop="emissionSource" label="排放源" />
            <!-- <el-table-column label="数据类型" :show-overflow-tooltip="true">
              <template #default="scope">
                {{ scope.row.dataType == 1 ? '原始数据' : '碳排数据' }}
              </template>
            </el-table-column> -->
            <el-table-column prop="value" label="数值" />
            <el-table-column prop="dataUnit" label="数据单位" />
            <el-table-column prop="percent" label="碳排占比" width="256">
              <template #default="scope">
                <el-progress
                  style="width: 187px"
                  :color="tepProgressColors[lIndex % 3][1]"
                  :percentage="scope.row.percent"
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
  reportId: {
    type: [String, Number],
    default: ''
  }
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
var listData = reactive([])
const getListData = async () => {
  let res = await proxy.api.examine.getActivivties(props.reportId)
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
watch(
  () => props.show,
  (value) => {
    showDialog.value = value
    if(value) {
      getListData()
    }
  },
  { immediate: true }
)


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
