<template>
  <div>
    <div class="c-top">
      <el-button class="icon" @click="back" :icon="Back" circle />
      <div class="title">申请认证</div>
    </div>
  <div class="c-container base-info">
    <div class="title">选择认证项目</div>
    <div class="c-auth-state">
      <div 
        v-for="(card, index) in cards"
        :key="index"
        class="c-card" 
        :class="{ 'is-selected': selectCertTypeIndex === index }"
        @click="selectCertType(index)"
      >
        <div>
          <div class="title">{{ card.title }}</div>
          <div class="subtitle">{{ card.subtitle }}</div>
        </div>
      </div>
    </div>
  </div>
    <el-form
      ref="formRef"
      :model="ruleForm"
      :rules="rules"
      label-position="top"
      class="c-form"
    >
      <div class="c-container base-info">
        <div class="title">填写基本信息</div>
        <div class="content">
          <el-form-item label="企业名称" prop="company">
            <el-input v-model="ruleForm.company" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="场地名称" prop="venueName">
            <el-input v-model="ruleForm.venueName" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="行业">
            <el-cascader
              class="wp"
              v-model="ruleForm.baseProfession"
              :options="industryOptions"
              :props="casprops"
              @change="industryChange"
              placeholder="请选择行业"
            />
          <!-- </el-form-item> -->
          <!-- <el-form-item label="核查机构" prop="region">
            <el-select
              class="wp"
              v-model="ruleForm.region"
              placeholder="请选择核查机构"
            >
              <el-option label="重庆凯瑞质量检测认证中心" value="1" />
              <el-option label="广州赛宝认证中心" value="2" />
            </el-select> -->
          </el-form-item>
          <el-form-item label="核查年份">
            <el-input v-model="ruleForm.year" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="联系人" prop="contacts">
            <el-input v-model="ruleForm.contacts" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="联系电话" prop="phone">
            <el-input v-model="ruleForm.phone" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="备注">
            <el-input v-model="ruleForm.other" placeholder="请输入" />
          </el-form-item>
          <el-form-item label=""></el-form-item>
        </div>
      </div>
      <div class="c-container product-info" v-if="selectCertTypeIndex === 1">
        <div class="product-header">
          <div class="title">认证产品信息</div>
          <el-button class="select-product" @click="openSelectProduct">
            <span class="icon-select iconfont mr10"></span>选择产品
          </el-button>
        </div>
        <div class="content">
          <el-form-item label="产品名称" prop="productName">
            <el-input v-model="ruleForm.productName" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="功能单位碳排放量" prop="emission">
            <el-input
              v-model="ruleForm.emission"
              placeholder="请输入请输入  /tCO₂e"
            >
              <template #append>
                <!-- <div>/tCO₂e</div> -->
                <el-select
                  v-model="ruleForm.emissionUnit"
                  placeholder=""
                  style="width: 115px"
                >
                  <el-option label="千克/kg" :value="1" />
                </el-select>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="行业">
            <el-cascader
              class="wp"
              v-model="ruleForm.productProfession"
              :options="industryOptions"
              :props="casprops"
              @change="industryChange"
              placeholder="请选择"
            />
          </el-form-item>
          <el-form-item label="生命周期阶段" prop="stage">
            <el-select class="wp" v-model="ruleForm.stage" placeholder="请选择">
              <el-option label="从摇篮到坟墓" value="1" />
              <el-option label="从摇篮到大门" value="2" />
            </el-select>
          </el-form-item>
          <el-form-item label="产品系列规格/型号" prop="model">
            <el-input v-model="ruleForm.model" placeholder="请输入" />
          </el-form-item>
          <el-form-item label=""></el-form-item>
          <el-form-item label="认证委托方名称" prop="entrustName">
            <el-input v-model="ruleForm.entrustName" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="认证委托方地方" prop="entrustAddress">
            <el-input v-model="ruleForm.entrustAddress" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="制造商名称" prop="makeName">
            <el-input v-model="ruleForm.makeName" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="制造商地址" prop="makeAddress">
            <el-input v-model="ruleForm.makeAddress" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="生产企业名称" prop="productionName">
            <el-input v-model="ruleForm.productionName" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="生产企业地址" prop="productionAddress">
            <el-input
              v-model="ruleForm.productionAddress"
              placeholder="请输入"
            />
          </el-form-item>
        </div>
      </div>
      <div class="c-container base-info">
        <div class="title">认证材料 (可提交申请后补充)</div>
        <div class="content">
          <el-form-item class="wp50" label="营业执照">
            <el-upload
              class="wp upload"
              drag
              action="http://10.24.7.163:8887/certification/upload"
              name="file"
              multiple
              :on-success="businessLicenseSuccess"
            >
              <!-- <el-icon class="el-icon--upload"><upload-filled /></el-icon> -->
              <div class="upload-icon">+</div>
              <div class="el-upload__text">点击上传文件</div>
              <!-- <template #tip> -->
                <div class="lhn1 color-808080">
                  支持 pdf、png、jpg、xlsx、doc、docx、zip
                  格式，文件大小不超过10MB
                </div>
              <!-- </template> -->
            </el-upload>
            <!-- <el-input v-model="ruleForm.businessLicense" placeholder="请输入" /> -->
          </el-form-item>
          <el-form-item class="wp50" label="其他凭证">
            <el-upload
              class="wp upload"
              drag
              action="http://10.24.7.163:8887/certification/upload"
              name="file"
              multiple
            >
              <!-- <el-icon class="el-icon--upload"><upload-filled /></el-icon> -->
              <div class="upload-icon">+</div>
              <div class="el-upload__text">上传其他凭证</div>
              <!-- <template #tip> -->
                <div class="lhn1 color-808080">
                  支持 pdf、png、jpg、xlsx、doc、docx、zip
                  格式，文件大小不超过10MB
                </div>
              <!-- </template> -->
            </el-upload>
            <!-- <el-input v-model="ruleForm.otherLiscence" placeholder="请输入" /> -->
          </el-form-item>
          <el-form-item class="wp mt-20" label="">
            <el-checkbox v-model="ruleForm.promise"
              >本企业承诺：本企业将遵守第三方机构的认证规则和程序，支付认证所需的文件审批、现场核查及其他有关的费用。</el-checkbox
            >
          </el-form-item>
        </div>
      </div>
      <div class="c-container base-info">
        <div class="title">认证寄送信息</div>
        <div class="content">
          <el-form-item label="收件人" prop="recipient">
            <el-input v-model="ruleForm.recipient" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="联系电话" prop="mobile">
            <el-input v-model="ruleForm.mobile" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="邮寄地址" prop="addrress">
            <el-input v-model="ruleForm.addrress" placeholder="请输入" />
          </el-form-item>
        </div>
      </div>

<div class="c-container base-info">
  <div class="title">选择认证机构</div>
  <div class="c-auth-state-new">
    <!-- 使用v-for循环生成6个图片卡片 -->
    <div 
  v-for="(image, index) in images"
  :key="index"
  class="c-card"
  :class="{ 'is-selected': selectCertCompnayIndex === index }"
  @click="selectCertCompnay(index)"
>
  <div class="card-image" :style="{ backgroundImage: 'url(' + image.url + ')' }"></div>
</div>
  </div>
</div>

    
    </el-form>
    <div class="flex-c">
      <el-button class="w80" @click="goBack">取 消</el-button>
      <el-button class="w80" @click="saveData">保存草稿</el-button>
      <el-button class="w80" type="primary" @click="submitData">提 交</el-button>
    </div>
  </div>
  <myProductVue
    :show="showSelectPro"
    @close="cancelSelectPro"
    @confirm="consfirmSelectPro"
  ></myProductVue>
</template>
<script setup>
import { ref, reactive, getCurrentInstance,onMounted } from 'vue'
import { ElMessageBox } from 'element-plus';
import { useRouter } from 'vue-router'
import { useRoute } from 'vue-router';
import { Back } from '@element-plus/icons-vue'

const { proxy } = getCurrentInstance()

const router = useRouter()
function back() {
  router.back()
}

const selectCertTypeIndex = ref(0);
const selectCertCompnayIndex = ref(0);
const images = ref([
  { url: '/images/cer1.png' },
  { url: '/images/cer2.png' },
  { url: '/images/cer3.png' },
  { url: '/images/cer4.png' },
  { url: '/images/cer5.png' },
  { url: '/images/cer6.png' }
]);

const selectCertType = (index) => {
  selectCertTypeIndex.value = index;
  console.log(selectCertTypeIndex)
};

const selectCertCompnay = (index) => {
  selectCertCompnayIndex.value = index;
  console.log(selectCertCompnayIndex)

};


const activeName = ref('first')
const handleChangeTab = (name) => {}

const formRef = ref(null)
const ruleForm = reactive({
  company: '',
  venueName: '',
  baseProfession: '',
  organization: '',
  year: '',
  contacts: '',
  phone: '',
  other: '',

  productName: '',
  emission: '',
  emissionUnit: 1,
  productProfession: '',
  stage: '',
  model: '',
  entrustName: '',
  entrustAddress: '',
  makeName: '',
  makeAddress: '',
  productionName: '',
  productionAddress: '',

  businessLicense: [],
  otherLiscence: [],
  promise: true,

  recipient: '',
  mobile: '',
  addrress: '',


})

const rules = reactive({
  company: { required: true, message: '必填项', trigger: 'blur' },
  venueName: { required: true, message: '必填项', trigger: 'blur' },
  region: { required: true, message: '必填项', trigger: 'blur' },
  contacts: { required: true, message: '必填项', trigger: 'blur' },
  productName: { required: true, message: '必填项', trigger: 'blur' },
  stage: { required: true, message: '必填项', trigger: 'blur' },
  model: { required: true, message: '必填项', trigger: 'blur' },
  entrustName: { required: true, message: '必填项', trigger: 'blur' },
  entrustAddress: { required: true, message: '必填项', trigger: 'blur' },
  makeName: { required: true, message: '必填项', trigger: 'blur' },
  makeAddress: { required: true, message: '必填项', trigger: 'blur' },
  productionName: { required: true, message: '必填项', trigger: 'blur' },
  productionAddress: { required: true, message: '必填项', trigger: 'blur' },
  mobile: { required: true, message: '必填项', trigger: 'blur' },
  recipient: { required: true, message: '必填项', trigger: 'blur' },
  addrress: { required: true, message: '必填项', trigger: 'blur' },
})

// const requestData = {
//     ...ruleForm,  // 展开ruleForm中的所有属性
//     selectedCertTypeIndex: selectCertTypeIndex.value,  // 添加选中的认证类型索引
//     selectedCertCompanyIndex: selectCertCompnayIndex.value  // 如果需要，也添加公司选择索引
//   };



const casprops = {
  expandTrigger: 'click',
  value: 'id',
  label: 'name',
}

const route = useRoute();  // 获取当前路由实例

const industryOptions = proxy.constants.industryOptions
const industryChange = (v) => {
  console.log(v)
}
const businessLicenseSuccess = (file, files) => {
  console.log(files)
}
const goBack = () => {
  router.go(-1)
}
// const saveData = () => {
//   router.go(-1)
// }


const getCertDetail = async (certId) => {
  try {
    // 假设 'certId' 是你想要获取详情的认证的ID
    let res = await proxy.api.cert.getCertDetail(certId);
    console.log(res)
    if (res && res.code === 200) {
      // 假设服务器响应的数据在 res.data 中
      console.log('Certification details:', res.data);
      console.log('Certification details:', res.data.details['selectedCertTypeIndex']);
      console.log('Certification details:', res.data.details.selectedCertCompanyIndex);


      // 更新前端的状态或模型，例如 ruleForm
      // 这里你可能需要按字段更新，或者做一些适配
      Object.assign(ruleForm, res.data.details);
      selectCertTypeIndex.value =  res.data.details['selectedCertTypeIndex']
      selectCertCompnayIndex.value  = res.data.details.selectedCertCompanyIndex

      console.log(ruleForm)
      console.log(selectCertTypeIndex)
      ElMessageBox({
        message: '认证详情加载成功',
        type: 'success',
      });
    } else {
      ElMessageBox({
        message: '加载认证详情失败: ' + (res.message || '未知错误'),
        type: 'error',
      });
    }
  } catch (error) {
    console.error('Failed to load certification details:', error);
    ElMessageBox({
      message: '请求错误，请检查网络或服务器配置',
      type: 'error',
    });
  }
};


onMounted(async() => {
  // console.log("Route params:", route.params);
  // console.log("router,params")
  console.log(route.params.id)
  const certID = route.params.id
  getCertDetail(certID);
  
});

const submitData = async () => {
  const certID = route.params.id
  console.log('Sending:', certID);

  const requestData = {
    ...ruleForm,  // 展开 ruleForm 中的所有属性
    selectedCertTypeIndex: selectCertTypeIndex.value,  // 添加选中的认证类型索引
    selectedCertCompanyIndex: selectCertCompnayIndex.value,  // 添加公司选择索引
    status: "待审核",
    id:certID
  };

  console.log('Sending:', requestData);
  // const certID = route.params.id

  console.log('Sending:', certID);

  let res = await proxy.api.cert.submitCert(requestData)
  
  console.log("res")

  console.log(res)
  console.log("res")
  router.go(-1)

  if (res && res.code == 200) {
    ElMessageBox({
      message: '认证企业',
      type: 'success',
    })
    console.log(res)
  }

}


const saveData = async () => {
  const certID = route.params.id

  const requestData = {
    ...ruleForm,  // 展开 ruleForm 中的所有属性
    selectedCertTypeIndex: selectCertTypeIndex.value,  // 添加选中的认证类型索引
    selectedCertCompanyIndex: selectCertCompnayIndex.value,  // 添加公司选择索引
    status: "待提交",
    id:certID
  };

    let res = await proxy.api.cert.submitCert(requestData);
    console.log('Response:', res);
    router.go(-1)

    if (res && res.code == 200) {
      ElMessageBox({
        message: '认证企业',
        type: 'success',
      });
    } else {
      ElMessageBox({
        message: '认证失败: ' + (res.message || '未知错误'),
        type: 'error',
      });
    }
  
}


// const saveData = async () => {
//   const requestData = {
//     ...ruleForm,  // 展开 ruleForm 中的所有属性
//     selectedCertTypeIndex: selectCertTypeIndex.value,  // 添加选中的认证类型索引
//     selectedCertCompanyIndex: selectCertCompnayIndex.value  // 添加公司选择索引
//   };

//   console.log('Sending:', requestData);

//   let res = await proxy.api.cert.submitCert(requestData)
//   if (res && res.code == 200) {
//     ElMessageBox({
//       message: '认证企业',
//       type: 'success',
//     })
//     console.log(res)
//   }

// }

const showSelectPro = ref(false)
const openSelectProduct = () => {
  showSelectPro.value = true
}
const cancelSelectPro = () => {
  showSelectPro.value = false
}
const consfirmSelectPro = (data) => {
  showSelectPro.value = false
}



</script>

<style scoped>
.c-card {
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.is-selected {
  background-color: #def1de !important; /* 使用 !important 确保样式应用 */
}
</style>


<script>
import myProductVue from './components/myProduct.vue'
export default {
  components: {
    myProductVue,
  },
  data() {
    return {
      cards: [
        {
          title: '组织碳认证',
          subtitle: '组织碳核查认证通过第三方机构对企业碳排放数据进行复核，是一种确保企业碳排放数据更加真实、准确、客观的机制，认证标准为ISO 14064。'
        },
        {
          title: '产品碳认证',
          subtitle: '产品碳足迹认证是对企业的产品碳足迹的评估与验证。产品碳足迹认证作为评估产品在生命周期内碳排放量的重要手段，正逐渐成为各行各业实施绿色转型的必备证书。产品碳足迹认证依据标准为ISO14067:2018、PAS 2050：2011。'
        },
        {
          title: '碳中和认证',
          subtitle: '碳中和认证能够为企业实现碳中和目标提供权威的背书。所有企业都可以开展碳中和认证，能够帮助企业规范控制碳排放，实现节能减排的良性循环和长期效益，增强企业应对环境和政策风险的能力，提升企业社会形象，吸引更多投资者、客户、消费者等利益相关者。认证标准为ISO 14068。'
        }
      ]
    };
  },
}
</script>

<style scoped>
.c-card {
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.is-selected {
  background-color: #def1de; /* 更明亮的绿色背景表示选中状态 */
}
</style>

<style lang="scss" scoped>
.c-top {
  display: flex;
  align-items: center;
  padding: 23px 0;
  .icon {
    width: 32px;
    height: 32px;
  }
  .title {
    margin-left: 32px;
    text-align: center;
    font-size: 28px;
    line-height: 39px;
    color: #191d23;
  }
}
.c-container {
  padding: 24px 30px;
  margin-bottom: 24px;
  background: #ffffff;
  box-shadow: 0px 0px 8px rgba(63, 133, 107, 0.08);
  border-radius: 6px;
}

.c-auth-state {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  .c-card {
    position: relative;
    display: flex;
    align-items: center;
    width: calc(50% - 10px);
    // height: 138px;
    background: #f2f8f2;
    border: 1px solid #e3ebea;
    border-radius: 6px;
    margin-top: 22px;
    .icon {
      margin: 0 22px;
      width: 78px;
      height: 78px;
      background: url('@/assets/images/approve-create-icon.png') 0 0 /100% no-repeat;
    }
    .title {
      font-weight: 400;
      font-size: 18px;
      line-height: 25px;
      color: #000000;

    }
    .subtitle {
      margin-top: 13px;
      padding-right: 93px;
      font-weight: 400;
      font-size: 14px;
      line-height: 23px;
      color: #7d9e88;
      opacity: 0.8;
    }
  }
  .c-card:nth-child(-n + 2) {
    margin-top: 12px;
  }
  .c-card::after {
    content: '可用';
    position: absolute;
    top: 0px;
    right: 0px;
    width: 65px;
    height: 22px;
    font-weight: 400;
    font-size: 12px;
    line-height: 25px;
    text-align: center;
    color: #94b09d;
    background: url('@/assets/images/approve-create-badge.png') 0 0 /100% no-repeat;
  }
}

.c-auth-state-new {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  .c-card {
    position: relative;
    display: flex;
    align-items: center;
    width: calc(33.333% - 10px);  // 改为每行三个
    background: #f2f8f2;
    border: 1px solid #e3ebea;
    border-radius: 6px;
    margin-top: 22px;
    .icon {
      margin: 0 22px;
      width: 78px;
      height: 78px;
      background: url('@/assets/images/approve-create-icon.png') 0 0 /100% no-repeat;
    }
    .title {
      font-weight: 400;
      font-size: 18px;
      line-height: 25px;
      color: #000000;
    }
    .subtitle {
      margin-top: 13px;
      padding-right: 15px;  // 这里可以稍微减小padding右侧距离，确保文本不被挤压
      font-weight: 400;
      font-size: 14px;
      line-height: 23px;
      color: #7d9e88;
      opacity: 0.8;
    }
  }
  .c-card:nth-child(-n + 3) {
    margin-top: 12px;
  }
  .c-card::after {
    content: '可用';
    position: absolute;
    top: 0px;
    right: 0px;
    width: 65px;
    height: 22px;
    font-weight: 400;
    font-size: 12px;
    line-height: 25px;
    text-align: center;
    color: #94b09d;
    background: url('@/assets/images/approve-create-badge.png') 0 0 /100% no-repeat;
  }
  .card-image {
  background-size: cover;
  background-position: center;
  width: 100%;
  height: 230px;  // 确保高度足够
  // border: 1px solid red;  // 调试边框
}

}


.card-image {
  background-size: cover;
  background-position: center;
  width: 100%;
  height: 300px;  // 确保高度足够
  // border: 1px solid red;  // 调试边框
}

.base-info {
  .title {
    margin-bottom: 22px;
    font-size: 20px;
    line-height: 25px;
    color: #191d23;
  }
}

.product-header {
  display: flex;
  justify-content: space-between;
  .select-product {
    width: 116px;
    height: 36px;
  }
}

.content {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}
.mt-20{
  margin-top: -20px;
}
</style>
<style scoped>
:deep().el-form-item {
  width: calc(33.33% - 12px);
  padding-bottom: 5px;
}
:deep().wp50.el-form-item {
  flex: calc(50% - 12px) 0 0;
}
:deep().el-upload-dragger {
  background: #f7f8f9;
}
:deep().el-checkbox__input.is-checked + .el-checkbox__label,
:deep().el-checkbox__label{
  color: #808080;
}
</style>
