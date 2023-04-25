<template>
  <el-dialog
    title="title"
    v-model="showDialog"
    width="300px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <span>这是一段信息</span>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">关 闭</el-button>
        <el-button type="primary" @click="confirm()">确 定</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<script setup>
import { defineProps, defineEmits, watch, ref, reactive } from 'vue'
const props = defineProps({
  show: {
    type: Boolean,
  },
})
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
</script>
<style scoped></style>
