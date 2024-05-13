<template>
  <div>
    <div class="flex-bt">
      <div class="c-page-title flex-c">
        <div class="c-back" @click="goBack">
          <el-icon><Back /></el-icon>
        </div>
        详情
      </div>
    </div>
    <div class="c-card">
      <div class="c-tabs">
        <a class="active" href="javascript:;">碳足迹结果</a>
        <a href="javascript:;" @click="jumpToProduct">生命周期建模</a>
      </div>
      <div class="part1">
        <div class="part-title">产品信息</div>
        <div class="part-main">
          <div class="flex-l c-left">
            <div class="box">
              <div class="label">产品名称</div>
              <div class="value">
                {{
                  detail.productDetails ? detail.productDetails.productName : ''
                }}
              </div>
            </div>
            <div class="box">
              <div class="label">产品类型</div>
              <div class="value">
                {{
                  detail.productDetails ? detail.productDetails.productType : ''
                }}
              </div>
            </div>
            <div class="box">
              <div class="label">型号</div>
              <div class="value">
                {{ detail.productDetails ? detail.productDetails.model : '' }}
              </div>
            </div>
            <div class="box">
              <div class="label">数据统计时段</div>
              <div class="value">
                {{
                  detail.productDetails
                    ? detail.productDetails.dataStatisticsPeriod
                    : ''
                }}
              </div>
            </div>
            <div class="box">
              <div class="label">数量（单位）</div>
              <div class="value">
                {{
                  detail.productDetails ? detail.productDetails.quantity : ''
                }}/
                {{ detail.productDetails ? detail.productDetails.unit : '' }}
              </div>
            </div>
            <div class="box">
              <div class="label">生命周期边界</div>
              <div class="value">
                {{
                  detail.productDetails
                    ? detail.productDetails.lifecycleBoundary
                    : ''
                }}
              </div>
            </div>
          </div>
          <div class="c-right">
            <!-- <el-upload
              class="upload-demo"
              drag
              action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
              multiple
            >
              <el-icon class="el-icon--upload"><upload-filled /></el-icon>
              <div class="el-upload__text">
                Drop file here or <em>click to upload</em>
              </div>
              <template #tip>
                <div class="el-upload__tip">
                  jpg/png files with a size less than 500kb
                </div>
              </template>
            </el-upload> -->
            <!-- v-model:file-list="fileList" -->
            <div class="c-img">
              <img
                v-if="
                  !!(detail.productDetails && detail.productDetails.productPic)
                "
                :src="detail.productDetails.productPic"
              />
              <div class="c-img-text">点击重新上传</div>
            </div>
            <el-upload
              class="wp c-upload"
              :class="{
                hide: !!(
                  detail.productDetails && detail.productDetails.productPic
                ),
              }"
              drag
              :action="uploadUrl"
              :data="extraData"
              name="file"
              multiple
              accept="image/*"
              :limit="1"
              :on-success="businessLicenseSuccess"
            >
              <div class="upload-icon">+</div>
              <div class="el-upload__text">上传</div>
              <div class="lhn1 color-808080">
                支持 pdf、png、jpg、xlsx、doc、docx、zip
                格式，文件大小不超过10MB
              </div>
            </el-upload>
          </div>
        </div>
      </div>
      <div class="part2">
        <div class="part-title flex-bt flex-mid">
          <div>碳足迹结果</div>
          <div class="flex-l">
            <!-- <el-button class="mr10">
              <i class="iconfont icon-daochu mr5"></i>
              导出数据
            </el-button>
            <el-upload
              v-model:file-list="fileList"
              class="upload-demo"
              :action="uploadUrl"
              :on-preview="handlePreview"
              :on-remove="handleRemove"
              list-type="picture"
            >
              <el-button type="primary"
                ><i class="iconfont icon-daoru mr5"></i>导入CPCD</el-button
              >
            </el-upload> -->
          </div>
        </div>
        <div class="part-main">
          <div class="c-left">
            <div class="box">
              <div class="text">
                <div>产品碳足迹</div>
                <span>产品生命周期内产生的温室气体排放量</span>
              </div>
              <div class="value">
                {{
                  detail.productDetails
                    ? detail.productDetails.carbonResult
                    : ''
                }}
                <span>{{
                  detail.productDetails ? detail.productDetails.carbonUnit : ''
                }}</span>
              </div>
            </div>
          </div>
          <div class="c-right">
            <div class="box" v-for="(d, index) in detail.stages" :key="index">
              <div class="title">{{ d.stageName }}</div>
              <div class="data">{{ d.percentage }}</div>
              <div class="unit">
                {{ d.CO2e }}
                <!-- <span>kgCO₂e/Piece(s)</span> -->
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="part3">
        <div class="part-title">碳足迹构成分析</div>
        <div class="part-main">
          <div class="btns">
            <template v-for="(item, index) in types" :key="index">
              <a
                :class="{ active: curIndex == index }"
                href="javascript:;"
                @click="toggleType(index)"
                >{{ item }}</a
              >
            </template>
          </div>
          <resultBar :detailData="detail" :curIndex="curIndex"></resultBar>
        </div>
      </div>
      <!-- <div class="part4">
        <div class="part-title">碳足迹构成分析</div>
        <div class="part-main">
          <div class="box box-chart">
            <analysis1Vue :chartData="detail['charData']"></analysis1Vue>
          </div> -->
      <!-- <div class="box box-chart">
            <analysis2Vue></analysis2Vue>
          </div> -->
      <!-- <div class="box">
            <div class="title">
              <div>全部</div>
              <span>{{
                detail.productDetails ? detail.productDetails.carbonResult : ''
              }}</span>
            </div>
            <el-table :data="tableData">
              <el-table-column fixed prop="stageName" label="环节" />
              <el-table-column prop="percent" label="占比">
                <template #default="scope">
                  <el-text type="primary">{{ scope.row.percentage }}</el-text>
                </template>
              </el-table-column>
              <el-table-column prop="emissions" label="碳排放量">
                <template #default="scope">
                  <el-text type="primary">{{ scope.row.CO2e }}</el-text>
                </template>
              </el-table-column>
            </el-table>
          </div> -->
      <!-- <div class="box">
            <div class="title">
              <div>全部</div>
              <span>145.743</span>
            </div>
            <el-table :data="tableData">
              <el-table-column fixed prop="process" label="类型" />
              <el-table-column prop="percent" label="占比">
                <template #default="scope">
                  <el-text class="mx-1" type="primary">{{
                    scope.row.percent
                  }}</el-text>
                </template>
              </el-table-column>
              <el-table-column prop="emissions" label="碳排放量kgCO₂e/Piece(s)">
                <template #default="scope">
                  <el-text class="mx-1" type="primary">{{
                    scope.row.emissions
                  }}</el-text>
                </template>
              </el-table-column>
            </el-table>
          </div> -->
      <!-- </div> -->
      <!-- </div> -->
    </div>
  </div>
</template>
<script setup>
import { Plus } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { ref, getCurrentInstance, onMounted } from 'vue'
import urls from '@/config'

var baseUrl = urls[process.env.NODE_ENV]

const { proxy } = getCurrentInstance()
/**
 * 获取路由参数
 */
const router = useRouter()
const query = ref({})
const goBack = () => {
  router.go(-1)
}
query.value = router.currentRoute.value.query
// tab切换
const jumpToProduct = () => {
  router.push({
    name: 'life-product',
    query: query.value,
  })
}
/**
 * 表格数据
 */
const detail = ref({})
const tableData = ref([])
/**图表筛选 */
// const types = ['按清单', '按类型', '按工序', '按环节']
const types = ['按清单', '按工序', '按环节']
const curIndex = ref(-1)
const toggleType = (index) => {
  curIndex.value = index * 1
}
const extraData = ref({})
const fileList = ref([])
const getDataReport = async () => {
  let res = await proxy.api.life.getDataReport(query.value.id)
  if (res.code == 200) {
    console.log(res.data)
    detail.value = res.data
    curIndex.value = 0
    tableData.value = res.data.stages
    extraData.value = {
      id: query.value.id,
    }
    if (res.data.productDetails && res.data.productDetails.productPic) {
      fileList.value = [{ url: res.data.productDetails.productPic }]
    }
  }
}

/** 上传 **/
const handlePreview = () => {}
const handleRemove = () => {}
const uploadUrl = ref(baseUrl + '/carbon_footprint/upload')

const businessLicenseSuccess = (res, file, files) => {
  console.log(res.data)
  detail.value.productDetails.productPic = res.data
}
onMounted(() => {
  query.value = router.currentRoute.value.query
  getDataReport()
})
</script>
<script>
import resultBar from './components/result-bar.vue'
import analysis1Vue from './components/analysis1.vue'
import analysis2Vue from './components/analysis2.vue'
export default {
  components: {
    resultBar,
    analysis1Vue,
    analysis2Vue,
  },
}
</script>
<style scoped lang="scss">
.c-back {
  color: #1f4b3f;
  font-weight: bold;
}
:deep().el-tabs__nav-scroll {
  display: flex;
}
:deep().el-tabs__nav-wrap::after {
  display: none;
}
:deep().el-tabs__header {
  margin: 0;
}
:deep().el-upload-dragger {
  background-color: #f7f8f9;
}
.part-title {
  font-weight: 500;
  font-size: 20px;
  color: #000000;
  padding: 20px 0;
}

.c-tabs {
  display: flex;
  font-size: 16px;
  color: #000000;
  a {
    display: block;
    padding: 14px 9px;
    line-height: 1;
    margin-right: 25px;
    border-bottom: 3px solid #fff;

    &.active {
      color: #1f4b3f;
      border-bottom: 3px solid #1f4b3f;
    }
  }
}

.part1 {
  border-bottom: 1px solid #ededed;
  .part-main {
    display: flex;
    justify-content: space-between;
    .c-left {
      width: calc(70% - 30px);
      flex-wrap: wrap;
      justify-content: space-between;
      .box {
        display: flex;
        line-height: 50px;
        padding: 0 22px 0;
        background: #f7f8f9;
        border-radius: 5px;
        margin-bottom: 16px;
        flex: calc(50% - 15px) 0 0;
        .label {
          flex: 100px 0 0;
          color: #828282;
        }
        .value {
          text-align: right;
          flex: 1 0 0;
        }
      }
    }
    .c-right {
      position: relative;
      width: 30%;
      &:hover .c-img-text {
        display: flex;
      }
      .c-img-text {
        display: flex;
        display: none;
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 1;
        justify-content: center;
        align-items: center;
        background: rgba(0, 0, 0, 0.1);
        color: #fff;
      }
      .c-img {
        width: 100%;
        height: 176px;
        overflow: hidden;
        img {
          width: 100%;
          height: auto;
        }
      }
      .c-upload {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 2;
        &.hide {
          opacity: 0;
        }
      }
    }
  }
}
.part2 {
  padding-bottom: 26px;
  border-bottom: 1px solid #ededed;
  .part-main {
    display: flex;
    .c-left {
      width: 50%;
      padding-right: 15px;
      .box {
        height: 123px;
        background: #f2f8f1;
        border-radius: 5px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 34px 0 23px;
        .text {
          line-height: 28px;
          font-size: 18px;
          color: #000000;
          span {
            font-size: 14px;
            color: #828282;
          }
        }
        .value {
          color: #1f4b3f;
          font-size: 36px;
          span {
            font-size: 18px;
          }
        }
      }
    }
    .c-right {
      display: flex;
      justify-content: space-between;
      width: 50%;
      padding-left: 15px;
      .box {
        width: calc(33.33% - 20px);
        height: 123px;
        border-radius: 5px;
        border: 1px solid #e3e6eb;
        padding: 0 20px;
        line-height: 28px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        .data {
          color: #1f4b3f;
        }
        .unit {
          span {
            color: #828282;
          }
        }
      }
    }
  }
}
.part3 {
  .part-main {
    padding: 22px;
    border: 1px solid #ededed;
    .btns {
      display: flex;
      a {
        display: block;
        width: 93px;
        line-height: 45px;
        border-radius: 6px;
        border: 1px solid #e3e6eb;
        font-size: 16px;
        margin-right: 20px;
        text-align: center;
        &.active {
          background: #f7f8f9;
        }
      }
    }
  }
}
.part4 {
  .part-main {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    .box-chart {
      border: 1px solid #e3e6eb;
      margin-bottom: 33px;
      padding: 8px 35px 40px;
    }
    .box {
      width: calc(50% - 42px);
      .title {
        padding: 0 18px;
        line-height: 55px;
        background: #f7f8f9;
        display: flex;
        justify-content: space-between;
        div {
          font-size: 16px;
        }
        span {
          font-size: 18px;
        }
      }
    }
  }
}
</style>
