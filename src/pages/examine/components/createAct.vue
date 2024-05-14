<template>
  <el-dialog
    title="设施/活动配置"
    v-model="showDialog"
    width="690px"
    :modal-append-to-body="true"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="close(formRef)"
  >
    <div class="c-main">
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <div class="part-title" v-if="editType == 'create'">
          模版选择
          <el-link type="primary" @click="openCreateTemp" class="ml20 f14">
            <el-icon><CirclePlus /></el-icon>
            新增模版
          </el-link>
          <el-link
            type="primary"
            @click="copyCreateTemp(form.template_id)"
            class="ml20 f14"
          >
            <el-icon><CirclePlus /></el-icon>
            复制模版
          </el-link>
        </div>
        <el-row v-if="editType == 'create'">
          <el-col :span="12">
            <el-form-item label="模板分类选择">
              <el-tree-select
                v-model="form.template_cat"
                :data="templatesCatOptions"
                node-key="value"
                @change="templateCatChange"
              >
                <template #default="{ node, data }">
                  {{ data.label }}
                </template>
              </el-tree-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item class="ml20" label="模板选择" prop="template_id">
              <el-select v-model="form.template_id" @change="templatesChange">
                <el-option
                  v-for="item in templatesOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                  {{ item.label }}
                  <el-text
                    type="primary"
                    @click.stop="
                      openEditTemp({ value: item.value, label: item.label })
                    "
                    class="ml20"
                  >
                    <el-icon><EditPen /> </el-icon>
                  </el-text>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="设施/活动名称" prop="activity_name">
              <el-input class="w280" v-model="form.activity_name"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <div class="part-title">数据填报</div>
        <el-row>
          <el-col :span="24">
            <el-table class="mb20" :data="dataItems" style="width: 100%">
              <el-table-column
                prop="dataitem_name"
                :show-overflow-tooltip="true"
                label="数据项中文名"
              />
              <el-table-column
                prop="dataitem_name_eng"
                :show-overflow-tooltip="true"
                label="数据项英文名"
              />
              <el-table-column
                prop="data_type"
                :show-overflow-tooltip="true"
                label="数据类型"
              />
              <el-table-column
                prop="default_value"
                :show-overflow-tooltip="true"
                label="数值"
              >
              <template #default="scope">
  <el-popover placement="bottom" :width="310" :visible.sync="scope.row.visible" trigger="click">
    <template #reference>
      <!-- 仅展示数据值，不提供下拉箭头，表明不可编辑 -->
      <div v-if="scope.row.data_type !== '基础数据'" class="data-value-display">
        {{ scope.row.default_value }}
      </div>
      <!-- 对于其他数据类型，提供下拉箭头，表明可通过 popover 编辑 -->
      <div v-else class="select-month" @click.stop="openEditDataItem(scope.$index)">
        {{ scope.row.default_value }}
        <el-icon><ArrowDown /></el-icon>
      </div>
    </template>
    <div class="popup">
      <!-- 在 popover 内部，也根据数据类型决定展示的内容 -->
      <!-- 因为“碳排系数”不提供编辑功能，这里不需要特别处理 -->
      <!-- 可拆分数据的处理逻辑保持不变 -->
      <div v-if="scope.row.data_type === '基础数据'">
        <ul class="c-monthes2">
          <li>
            年数据：<el-input
              size="small"
              class="w86"
              v-model="scope.row.default_value"
              type="number"
              placeholder=""
              @blur="changeDefaultValue(scope.row)"
            />
          </li>
        </ul>
        <ul class="c-monthes">
          <li v-for="(item, index) in scope.row.values" :key="item.id">
            {{ index  }}月
            <el-input
              size="small"
              class="w86"
              v-model="scope.row.values[index]"
              type="number"
              placeholder=""
              @blur="changeMonthData(scope.row)"
            />
          </li>
        </ul>
        <div class="flex-r pt20 pb20 pr30">
          <el-button @click="cancelDatas(scope.$index)" class="mr10">取消</el-button>
          <el-button @click="saveDatas(scope.$index)" class="c-button-blank">保存</el-button>
        </div>
        
      </div>
      <div v-if="scope.row.data_type !== '基础数据'">
        <ul class="c-monthes2">
          <li>
            {{scope.row.data_type}}<el-input
              size="small"
              class="w86"
              v-model="scope.row.default_value"
              type="number"
              placeholder=""
              @blur="changeDefaultValue(scope.row)"
            />
          </li>
        </ul>
        <div class="flex-r pt20 pb20 pr30">
          <el-button @click="cancelDatas(scope.$index)" class="mr10">取消</el-button>
          <el-button @click="saveDatas(scope.$index)" class="c-button-blank">保存</el-button>
        </div>
        
      </div>
    </div>
  </el-popover>
</template>
              </el-table-column>
              <el-table-column
                prop="unit"
                :show-overflow-tooltip="true"
                label="数据单位"
              />
              <!-- <el-table-column
                prop="factor_value"
                :show-overflow-tooltip="true"
                label="碳排因子系数"
              /> -->
            </el-table>
          </el-col>
        </el-row>

        <div class="part-title">
          <div>碳排数据预览</div>
        </div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="计算公式">
              <el-input
                readonly
                class="w280"
                v-model="formulaData.formula_name"
              >
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="公式预览">
              <el-input
                readonly
                class="w280"
                v-model="formulaData.formula_content"
              >
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="计算过程预览">
              <el-input readonly v-model="formulaData.calculation_preview">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="碳排结果">
              <el-input readonly v-model="formulaData.carbon_emission">
              </el-input> </el-form-item
          ></el-col>
        </el-row>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="calculatePreview()"
          >计算预览</el-button
        >
        <el-button @click="close(formRef)">取 消</el-button>
        <el-button type="primary" @click="confirm(formRef)">保 存</el-button>
      </span>
    </template>
  </el-dialog>
  <editTemplate
    :show="showTemp"
    @close="cancelTemp"
    @confirm="saveTemp"
    :tid="curTemplateAct.value"
    :if_copy="curTemplateAct2.value"
  ></editTemplate>
</template>
<script setup>
import { ElMessage } from "element-plus";
import {
  defineProps,
  defineEmits,
  watch,
  ref,
  reactive,
  getCurrentInstance,
} from "vue";
import editTemplate from "./editTemplate.vue";
const { proxy } = getCurrentInstance();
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
  activity_id: {
    type: [String, Number],
  },
});
const showDialog = ref(false);
const emits = defineEmits(["close", "confirm"]);
let formRef = ref(null);
const form = reactive({
  template_cat: "", //模版分类
  activity_name: "", //设施活动名称
  template_id: "", //模板
  report_id: "",
  report_data: [],
});
const formulaData = ref({
  formula_id: "",
  formula_name: "",
  carbon_emission: "",
  calculation_preview: "",
  formula_content: "",
});
const rules = reactive({
  //   emissionSource: { required: true, message: '必填项', trigger: 'blur' },
  activity_name: { required: true, message: "必填项", trigger: "blur" },
  template_id: { required: true, message: "必填项", trigger: "blur" },
});
/**模板数据 */
const templatesCatOptions = ref([]);
const templatesOptions = ref([]);
const templateDetail = ref({});
const dataItems = ref([]);
const getTemplateListChildren = async (v) => {
  let res = await proxy.api.examine.getTemplateListChildren(v);
  if (res && res.code == 200) {
    templatesOptions.value = res.data;
  }
};
const autoFillName = (template_id) => {
  templatesOptions.value.forEach((it) => {
    if (it.value == template_id) {
      form.activity_name = it.label;
      return;
    }
  });
};
const templateCatChange = (template_id) => {
  getTemplateListChildren(template_id);
};
const templatesChange = async (template_id) => {
  autoFillName(template_id);
  let res = await proxy.api.examine.getOneActTemp(template_id);
  if (res.code == 200) {
    if (
      Object.prototype.toString.call(res.data.data_items) == "[object Array]"
    ) {
      res.data.data_items.forEach((it) => {
        it.visible = false;
        it.values = {};
        let average = 0;
        if (!isNaN(it.default_value)) {
          average = (it.default_value / 12).toFixed(3);
        }
        for (let i = 1; i <= 12; i++) {
          it.values[i] = average;
        }
      });
      dataItems.value = res.data.data_items || [];
    }
    formulaData.value.formula_id = res.data.formula_id;
    formulaData.value.formula_name = res.data.formula_name;
    formulaData.value.formula_content = res.data.formula_content;
    templateDetail.value = res.data ? res.data : { data_items: [] };
  }
};
const automatic = ref(true);
const getTemplateAct = async () => {
  let res = await proxy.api.examine.getTemplateAct();
  if (res.code == 200) {
    templatesCatOptions.value = res.data ? res.data : [];
  }
};
const getAct = async () => {
  let res = await proxy.api.examine.getOneActivity(props.activity_id);
  if (res.code == 200) {
    form.activity_name = res.data.activity_name || "";
    form.template_id = res.data.template_id;
    form.report_data = res.data.data_items;
    dataItems.value = res.data.data_items;
    formulaData.value.formula_id = res.data.formula_id;
    formulaData.value.formula_name = res.data.formula_name;
    formulaData.value.formula_content = res.data.formula_content;
  }
};
const resetForm = () => {
  dataItems.value = [];

  form.template_cat = ""; //模版分类
  form.activity_name = ""; //设施活动名称
  form.template_id = ""; //模板
  form.report_id = "";
  form.report_data = [];

  formulaData.value = {
    formula_id: "",
    formula_name: "",
    carbon_emission: "",
    calculation_preview: "",
    formula_content: "",
  };
};
watch(
  () => props.show,
  (value) => {
    showDialog.value = value;
    resetForm();
    if (value) {
      if (props.editType == "edit") {
        getAct();
      }
      getTemplateAct();
    }
  },
  { immediate: true }
);

// 编辑模版
const showTemp = ref(false);
const curTemplateAct = ref({});
const curTemplateAct2 = ref({});

const openCreateTemp = () => {
  showTemp.value = true;
  curTemplateAct.value = {};
};
const copyCreateTemp = (data) => {
  let data1 = { value: data, label: "二氧化碳灭火剂更换/消耗" };
  let data2 = { value: true };
  showTemp.value = true;
  curTemplateAct.value = data1;
  curTemplateAct2.value = data2;
};
const openEditTemp = (data) => {
  let data2 = { value: false };
  showTemp.value = true;
  curTemplateAct.value = data;
  curTemplateAct2.value = data2;
};
const cancelTemp = () => {
  showTemp.value = false;
};
const saveTemp = (data) => {
  // 编辑模版成功需要刷新
  // 刷新模板信息
  templatesOptions.value.forEach((it) => {
    if (it.value == data.template_id) {
      it.label = data.activity_template_name;
      return;
    }
  });
  if (data.template_id == form.template_id) {
    templatesChange(data.template_id);
  }
  // showTemp.value = false
};
// 编辑月数据
const openEditDataItem = (index) => {
  if (this.dataItems[index].data_type === '基础数据') {
    this.dataItems[index].visible = true;
  }
};
const changeMonthData = (item) => {
  let total = 0;
  for (let p in item.values) {
    if (!isNaN(item.values[p])) {
      total += item.values[p] * 1;
    }
  }
  item.default_value = total.toFixed(3);
};
const changeDefaultValue = (it) => {
  let average;
  if (!isNaN(it.default_value)) {
    average = (it.default_value / 12).toFixed(3);
    for (let i = 1; i <= 12; i++) {
      it.values[i] = average;
    }
  }
};
/**取消保存数据 */
const cancelDatas = (index) => {
  dataItems.value[index].visible = false;
};
/**保存数据 */
const saveDatas = (index) => {
  let item = dataItems.value[index];
  item.default_value = 0;
  for (let k in item.values) {
    item.default_value += item.values[k] * 1;
  }
  item.default_value = Math.round(item.default_value * 100) / 100;
  item.visible = false;
};

const calculatePreview = async () => {
  if (!form.template_id) {
    ElMessage({
      type: "warning",
      message: "未选择模板",
    });
    return;
  }
  let res = await proxy.api.examine.calculatePreview({
    template_id: form.template_id,
    activity_data: dataItems.value,
    formula_id: formulaData.value.formula_id,
  });
  if (res.code == 200) {
    formulaData.value.carbon_emission = res.data.emission;
    formulaData.value.calculation_preview = res.data.calculation_process;
  }
};
const close = (formRef) => {
  formRef.resetFields();
  emits("close");
};
const confirm = async (formRef) => {
  await formRef.validate((valid, fields) => {
    if (valid) {
      form.report_data = [];
      dataItems.value.forEach((it) => {
        form.report_data.push({
          dataitem_id: it.dataitem_id,
          values: it.values,
        });
      });
      emits("confirm", form);
    } else {
      console.log("error submit!", fields);
    }
  });
  // emits('close')
};

const casprops = {
  expandTrigger: "click",
  value: "value",
  label: "label",
};
</script>
<style scoped lang="scss">
.fixed-data-container {
  display: flex;
  align-items: center; /* 垂直居中对齐 */
  gap: 10px; /* 标签和输入框之间的间距 */
}

:deep().el-tree-node__expand-icon {
  font-size: 25px;
}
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
.popover-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start; /* 使内容靠左对齐 */
}

/* 调整固定数据输入框的样式 */
.fixed-data-input {
  width: 180px; /* 或其他适合的宽度 */
  margin-bottom: 10px; /* 如果需要，可以添加一些底部外边距 */
}

.edit-icon-wrap {
  display: flex;
}
.edit-icon {
  width: 20px;
  height: 20px;
  background: url("@/assets/images/edit-icon.png") no-repeat 0 0/20px 20px;
}
.popup {
  width: 310px;
  background: #fff;
  // box-shadow: 0px 0px 18px rgba(45, 50, 46, 0.2);
  border-radius: 3px;
  z-index: 10;
  height: 500px;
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
  .c-monthes,
  .c-monthes2 {
    padding-top: 20px;
    height: 380px;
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
  .c-monthes2 {
    height: auto;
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
</style>
