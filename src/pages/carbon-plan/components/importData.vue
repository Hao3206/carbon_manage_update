<template>
  <el-dialog
    title="批量导入"
    v-model="showDialog"
    width="570px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <div>
      <div class="flex-bt pb15">
        <span>上传文件</span>
        <el-link type="primary" href="javascript:;">下载模版</el-link>
      </div>
      <div class="upload-wrap">
        <!-- accept -->
        <el-upload
          class="upload"
          drag
          action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
          name="file"
        >
          <!-- <el-icon class="el-icon--upload"><upload-filled /></el-icon> -->
          <div class="upload-icon">+</div>
          <div class="el-upload__text">点击或者文件拖拽到这里上传</div>
          <!-- <template #tip> -->
            <div class="lhn1 color-808080">支持文件格式：.xlsx</div>
          <!-- </template> -->
        </el-upload>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close()">取 消</el-button>
        <el-button type="primary" @click="confirm()">保 存</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<script setup>
import { UploadFilled } from '@element-plus/icons-vue'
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
<style scoped lang="scss">
.upload-wrap {
}
</style>
<style scoped>
:deep().el-upload-dragger {
  background: #f7f8f9;
}
</style>
