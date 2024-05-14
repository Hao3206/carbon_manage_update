<template>
  <div>
    <div class="c-page-title">我的认证</div>
    <div class="c-container">
      <div class="c-filters">
        <div>
          <!-- <el-date-picker v-model="year" type="year" placeholder="选择年份" /> -->
          认证状态：
          <el-select v-model="status" class="ml10" placeholder="选择状态">
            <el-option
              v-for="item in statusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <!-- <el-select v-model="mode" class="ml10" placeholder="选择模式">
            <el-option
              v-for="item in modeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select> -->
          <!-- <el-input
            v-model="approveName"
            class="ml10 w280"
            placeholder="请输入因子库名称"
            :suffix-icon="Search"
          /> -->
        </div>
        <el-button type="primary" :icon="Plus" @click="newApprove"
          >新增认证申请</el-button
        >
      </div>
      <div class="c-content">
        <div v-for="cert in certifications" :key="cert.id" class="c-card">
    <div class="header">
      <div class="left">
        <!-- <div class="icon"></div> -->
        <div class="state">
          <div class="title">{{ cert.certificationType }}</div>
          <div>
            <el-tag type="success" color="#dbeedf" class="mr20" effect="light" round>
              {{ cert.tag1 }}
            </el-tag>
            <el-tag
              type="danger"
              class="mr20"
              color="transparent"
              effect="plain"
              round
            >
              {{ cert.status }}
            </el-tag>
          </div>
        </div>
      </div>
      <div class="right">
        <el-button class="w90 blank-primary" size="large" round @click="editApprove(cert.id)">查看</el-button>
        <el-button class="w90 f20" size="large" :icon="MoreFilled" round></el-button>
      </div>
    </div>
    <div class="line"></div>
    <div class="c-list">
      <div class="ul">
        <div class="label">企业名</div>
        <div class="value">{{ cert.companyName }}</div>
        <div class="label">行业</div>
        <div class="value">{{ cert.industry }}</div>
        <div class="label">核查机构</div>
        <div class="value">{{ cert.organization }}</div>
        <div class="label" v-if="cert.certificationType === '产品碳认证'">产品名字</div>
        <div class="value" v-if="cert.certificationType === '产品碳认证'">{{ cert.productName }}</div>
      </div>
      <div class="ul">
        <div class="label" v-if="cert.certificationType === '组织碳认证'">场地名称</div>
        <div class="value" v-if="cert.certificationType === '组织碳认证'">{{ cert.venueName }}</div>
        <div class="label">备注</div>
        <div class="value">{{ cert.remark }}</div>
        <div class="label">核查年份</div>
        <div class="value">{{ cert.checkYear }}</div>
        <div class="label">最近更新</div>
        <div class="value">{{ cert.lastUpdated }}</div>
      </div>
    </div>
  </div>

      </div>
      <!-- <div class="flex-r">
        <el-pagination
          layout="prev, pager, next"
          hide-on-single-page
          :total="1000"
          class="c-page"
          @prev-click="prev"
          @next-click="next"
          @current-change="change"
        />
      </div> -->
    </div>
  </div>
</template>

<script setup>
import { ref,getCurrentInstance } from "vue";
import { Search, Plus, MoreFilled } from "@element-plus/icons-vue";
import { useRouter } from "vue-router";
const { proxy } = getCurrentInstance()


const getCertInfo = async () => {
  let res = await proxy.api.cert.getCertInfo()
  if (res.code == 200) {
    console.log(res)
//     const temp_data = [
//   {
//     id: 1,
//     certificationType: '产品碳足迹认证',
//     tag1: '演示样例',
//     status: '待提交',
//     companyName: '浙东碳管理平台演示场站',
//     industry: '制造业/橡胶和塑料制品业/橡胶制品业/轮胎制造',
//     organization: '宁波暂时科技认证中心',
//     productName: '低碳水杯',
//     venueName: '浙东碳管理平台演示场站',
//     remark: '无',
//     checkYear: '2023',
//     lastUpdated: '2023.10.30 22:59'
//   },
// ]
    // certifications.value = res.data;
    certifications.value = res.data;
    console.log(res.data)
  }
}
getCertInfo()

const certifications = ref([

])


const year = ref("");

const status = ref("");
const statusOptions = [
  {
    value: 1,
    label: "待提交",
  },
  {
    value: 2,
    label: "待核查",
  },
  {
    value: 3,
    label: "核查中",
  },
  {
    value: 4,
    label: "核查退回",
  },
  {
    value: 5,
    label: "认证成功",
  },
];

const mode = ref("");
const modeOptions = [
  {
    value: 1,
    label: "卡片模式",
  },
  {
    value: 2,
    label: "简约模式",
  },
];

const approveName = ref("");
const router = useRouter();

function newApprove() {
  router.push({ name: "approveCreate" });
}

const editApprove = (certId) => {
  console.log(certId)
  router.push({ name: "approveEdit", params: { id: certId } });
};

function prev(value) {
  // alert(value);
}
function next(value) {
  // alert(value);
}
function change(value) {
  // alert(value);
}
</script>

<style lang="scss" scoped>
.c-container {
  padding: 0 24px 30px;
  background: #ffffff;
  box-shadow: 0px 0px 8px rgba(63, 133, 107, 0.08);
  border-radius: 6px;
  .c-filters {
    display: flex;
    justify-content: space-between;
    padding-top: 30px;
  }
}
.c-content {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  padding-top: 24px;
  .c-card {
    width: calc(50% - 10px);
    background: url("@/assets/images/approve-card-BR.png") no-repeat 0 0/100%,
      url("@/assets/images/approve-card-TL.png") no-repeat 0 0/100%;
    background-color: #f2f8f2;
    border-radius: 6px;
    margin-bottom: 24px;
    .header {
      display: flex;
      justify-content: space-between;
      .left {
        display: flex;
        flex: 60% 0 0;
        .icon {
          flex: 84px 0 0;
          height: 85px;
          margin-left: 22px;
          margin-top: 28px;
          background: url("@/assets/images/approve-icon.png") no-repeat 0 0/100%;
        }
        .state {
          margin-left: 34px;
          .title {
            padding: 37px 0 12px;
            font-weight: 400;
            font-size: 28px;
            line-height: 39px;
            color: #1f4b3f;
          }
        }
      }
      .right {
        display: flex;
        align-items: flex-end;
        padding-right: 34px;
      }
    }
    .c-list {
      display: flex;
      justify-content: space-between;
      padding: 0 30px;
      .ul:last-child {
        flex: 40% 0 0;
      }
      .label {
        font-weight: 400;
        font-size: 14px;
        line-height: 20px;
        color: #7d9e88;
        padding-bottom: 6px;
      }
      .value {
        font-weight: 400;
        font-size: 14px;
        line-height: 20px;
        color: #000000;
        padding-bottom: 15px;
      }
    }
  }
  .line {
    margin: 24px 30px 20px;
    height: 0px;
    border: 1px solid #c8e3d1;
  }
}
</style>
<style scoped>
  :deep().el-tag{
    height: 25px;

  }
  :deep().el-tag--plain.el-tag--danger {
    background-color: transparent;
    border-color: #EA6B6B;
    color: #EA6B6B;
}
</style>
