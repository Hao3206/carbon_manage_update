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
              <div class="value">淋浴房</div>
            </div>
            <div class="box">
              <div class="label">产品类型</div>
              <div class="value">卫浴产品</div>
            </div>
            <div class="box">
              <div class="label">型号</div>
              <div class="value">RE50</div>
            </div>
            <div class="box">
              <div class="label">数据统计时段</div>
              <div class="value">2023年1月1日至2023年12月31日</div>
            </div>
            <div class="box">
              <div class="label">数量（单位）</div>
              <div class="value">1套</div>
            </div>
            <div class="box">
              <div class="label">生命周期边界</div>
              <div class="value">从摇篮到大门（从原材料获取到货运至码头）</div>
            </div>
          </div>
          <div class="c-right">
            <el-upload
              class="wp upload"
              drag
              :action="uploadUrl"
              name="file"
              multiple
              :on-success="businessLicenseSuccess"
            >
              <!-- <el-icon class="el-icon--upload"><upload-filled /></el-icon> -->
              <div class="upload-icon">+</div>
              <div class="el-upload__text">上传</div>
              <!-- <template #tip> -->
              <div class="lhn1 color-808080">
                支持 pdf、png、jpg、xlsx、doc、docx、zip
                格式，文件大小不超过10MB
              </div>
              <!-- </template> -->
            </el-upload>
          </div>
        </div>
      </div>
      <div class="part2">
        <div class="part-title flex-bt flex-mid">
          <div>碳足迹结果</div>
          <div class="flex-l">
            <el-button class="mr10">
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
              <!-- <template #tip>
                    <div class="el-upload__tip">
                      jpg/png files with a size less than 500kb
                    </div>
                  </template> -->
            </el-upload>
          </div>
        </div>
        <div class="part-main">
          <div class="c-left">
            <div class="box">
              <div class="text">
                <div>产品碳足迹</div>
                <span>产品生命周期内产生的温室气体排放量</span>
              </div>
              <div class="value">145.743 <span>kgCO₂e/Piece(s)</span></div>
            </div>
          </div>
          <div class="c-right">
            <div class="box">
              <div class="title">原材料获取阶段</div>
              <div class="data">80.25%</div>
              <div class="unit">116.954 <span>kgCO₂e/Piece(s)</span></div>
            </div>
            <div class="box">
              <div class="title">零件制造阶段</div>
              <div class="data">16.96%</div>
              <div class="unit">24.716 <span>kgCO₂e/Piece(s)</span></div>
            </div>
            <div class="box">
              <div class="title">运输及生产阶段</div>
              <div class="data">2.79%</div>
              <div class="unit">4.071 <span>kgCO₂e/Piece(s)</span></div>
            </div>
          </div>
        </div>
      </div>
      <div class="part3">
        <div class="part-title">碳足迹结果</div>
        <div class="part-main">
          <div class="btns">
            <a class="active" href="javascript:;">按清单</a>
            <a href="javascript:;">按类型</a>
            <a href="javascript:;">按工序</a>
            <a href="javascript:;">按环节</a>
          </div>
          <resultBar></resultBar>
        </div>
      </div>
      <div class="part4">
        <div class="part-title">碳足迹构成分析</div>
        <div class="part-main">
          <div class="box box-chart">
            <analysis1Vue></analysis1Vue>
          </div>
          <!-- <div class="box box-chart">
            <analysis2Vue></analysis2Vue>
          </div> -->
          <div class="box">
            <div class="title">
              <div>全部</div>
              <span>145.743</span>
            </div>
            <el-table :data="tableData">
              <el-table-column fixed prop="process" label="环节" />
              <el-table-column prop="percent" label="占比">
                <template #default="scope">
                  <el-text type="primary">{{ scope.row.percent }}</el-text>
                </template>
              </el-table-column>
              <el-table-column prop="emissions" label="碳排放量kgCO₂e/Piece(s)">
                <template #default="scope">
                  <el-text type="primary">{{ scope.row.emissions }}</el-text>
                </template>
              </el-table-column>
            </el-table>
          </div>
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
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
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
        query: query.value
    })
}
/**
 * 上传
 */
const uploadUrl = ref(
  'https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15'
)
const businessLicenseSuccess = (file, files) => {
  console.log(files)
}

/**
 * 表格数据
 */
const tableData = ref([
  {
    process: '原材料获取阶段',
    percent: '80.25%',
    emissions: '116.95',
  },
  {
    process: '零件制造阶段',
    percent: '16.96%',
    emissions: '24.716',
  },
  {
    process: '运输阶段',
    percent: '1.79%',
    emissions: '2.608',
  },
  {
    process: '产品生产阶段',
    percent: '1%',
    emissions: '1.463',
  },
])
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
      width: 30%;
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
