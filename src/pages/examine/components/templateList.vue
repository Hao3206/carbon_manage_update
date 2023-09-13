<template>
  <el-dialog
    title="活动模板"
    v-model="showDialog"
    width="690px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div class="c-main"></div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">关 闭</el-button>
      </span>
    </template>
  </el-dialog>
  <editTemplate
    :show="showTemp"
    @close="cancelTemp"
    @confirm="saveTemp"
  ></editTemplate>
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
import editTemplate from './editTemplate.vue'
const { proxy } = getCurrentInstance()
const props = defineProps({
  show: {
    type: Boolean,
  },
  reportId: {
    type: [String, Number],
  },
  editType: {
    type: String,
  },
})
const showDialog = ref(false)
const emits = defineEmits(['close', 'confirm'])
const getTemplates = async () => {

}
// 编辑模版
const showTemp = ref(false)
const openTemp = () => {
  showTemp.value = true
}
const cancelTemp = () => {
  showTemp.value = false
}
const saveTemp = (data) => {
  console.log(data)
  // showTemp.value = false
}
watch(
  () => props.show,
  (value) => {
    showDialog.value = value
    if (value) {
      getTemplates()
    }
  },
  { immediate: true }
)

const close = () => {
  emits('close')
}
</script>
<style scoped>
.c-main {
  margin-top: -26px;
}
.part-title {
  font-size: 16px;
  line-height: 22px;
  text-transform: capitalize;
  color: #191d23;
  padding: 10px 0 15px;
  display: flex;
  /* justify-content: space-between; */
}
.toggle {
  font-size: 14px;
}
.toggle span {
  color: #1f4b3f;
}
.label-right {
  position: absolute;
  right: 20px;
  top: -4px;
}
:deep().el-checkbox__label {
  color: #1f4b3f;
  font-size: 12px;
}
.c-by-hand {
  text-align: center;
  border: 1px dashed #d1d5dc;
  border-radius: 6px;
  padding: 10px 0;
  margin-bottom: 15px;
}
.c-icon {
  display: inline-block;
  text-align: center;
  font-size: 16px;
  margin-right: 10px;
  width: 20px;
  height: 20px;
  line-height: 20px;
  color: #1f4b3f;
  background: #e7f1e7;
  border-radius: 50%;
}
.edit-icon-wrap {
  display: flex;
}
.edit-icon {
  width: 20px;
  height: 20px;
  background: url('@/assets/images/edit-icon.png') no-repeat 0 0/20px 20px;
}
</style>
