<template>
  <div>
    <div class="flex-bt">
      <div class="c-page-title flex-c">
        <div class="c-back" @click="goBack">
          <el-icon><Back /></el-icon>
        </div>
        生命周期建模/{{ query.type == 'create' ? '新建产品' : '产品名称' }}
      </div>
      <div class="pt20">
        <el-button><i class="iconfont mr5 icon-save"></i>仅保存</el-button>
        <el-button type="primary"
          ><i class="iconfont mr5 icon-jisuan"></i>保存并计算</el-button
        >
      </div>
    </div>
    <div class="c-title mb15">
      <i class="iconfont icon-chanpin"></i>产品名称:RE50淋浴房
    </div>
    <div class="c-card">
      <div class="flex-bt mb20">
        <div class="c-left">
          <div class="c-white-box"></div>
        </div>
        <div class="c-right">
          <div class="c-part">
            <div class="c-blue-box">
              输入
              <div class="sub-title">原料 / 耗材 / 能源 / 资源</div>
            </div>
            <div class="c-blue-box">工序</div>
            <div class="c-blue-box">
              输出
              <div class="sub-title">废料 / 废气 / 废水</div>
            </div>
          </div>
        </div>
      </div>
      <!-- 材料 -->
      <div class="flex-bt mb20">
        <div class="c-left">
          <div class="c-blue-box">
            <i class="fb iconfont icon-chandizhicai"></i>原料获取
          </div>
        </div>
        <div class="c-right">
          <div
            class="c-part"
            v-for="(data, index) in modalData.material"
            :key="index"
          >
            <div class="c-light-grey-box">
              <!-- 添加的输入列表 -->
              <div class="list">
                <div
                  class="cell"
                  v-for="(l, sindex) in data.list"
                  :key="sindex"
                >
                  <div class="icon-wrap">
                    <div class="icon">
                      <i class="iconfont icon-yingyongguanli"></i>
                    </div>
                    {{ l.name }}
                  </div>
                  <!-- <div class="brief">2Item(s)</div> -->
                  <div
                    class="line-box"
                    :class="'line-box-' + sindex"
                    v-if="sindex > 0"
                  ></div>
                </div>
              </div>
              <div
                class="flex-l c-button"
                @click="openEntry(index)"
                v-if="data.id > 0"
              >
                <el-button
                  class="mr10"
                  size="small"
                  type="success"
                  :icon="Plus"
                  circle
                  :disabled="!(data.id > 0)"
                />
                添加输入
              </div>
            </div>
            <div class="c-light-grey-box">
              <div class="c-pro-cell">
                <div class="c-index">{{ index + 1 }}</div>
                <div class="name-box">
                  <div class="name">
                    {{ data.name }}
                    <div class="brief"></div>
                  </div>
                  <div class="out">产出物-名称</div>
                  <div class="c-pro-brief">
                    <div>工序名称：XX</div>
                    <div>产出物名称：XX</div>
                    <div>实际使用的数量：XX</div>
                    <div>产出物数量：XX</div>
                    <div>产出物单位：XXXXXXX</div>
                  </div>
                </div>
                <div class="line-box-name"></div>
              </div>
              <div
                class="flex-l c-button mt10"
                v-if="index == modalData.material.length - 1"
                @click="openProcess"
              >
                <el-button
                  class="mr10"
                  size="small"
                  type="success"
                  :icon="Plus"
                  circle
                  plain
                />添加工序
              </div>
              <div class="c-box-dash"></div>
            </div>
            <div class="c-light-grey-box">
              <div
                class="list"
                v-for="(l, oindex) in data.listOut"
                :key="oindex"
              >
                <div class="cell">
                  <div class="icon-wrap">
                    <div class="icon">
                      <i class="iconfont icon-yingyongguanli"></i>
                    </div>
                    {{ l.name }}
                  </div>
                  <div class="brief"></div>
                  <!-- <div class="brief">2Itmes</div> -->

                  <div
                    v-if="oindex > 0"
                    class="line-box-out"
                    :class="'line-box-out-' + oindex"
                  ></div>
                </div>
              </div>
              <div
                class="flex-l c-button"
                v-if="data.id > 0"
                @click="openOutput(index)"
              >
                <el-button
                  class="mr10"
                  size="small"
                  type="success"
                  :icon="Plus"
                  circle
                  :disabled="!(data.id > 0)"
                ></el-button
                >添加输出
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 产品 -->
      <div class="flex-bt mb20">
        <div class="c-left">
          <div class="c-blue-box">
            <i class="iconfont icon-shengchanguanli"></i>
            生产
          </div>
        </div>
        <div class="c-right">
          <div
            class="c-part"
            v-for="(data, index) in modalData.product"
            :key="index"
          >
            <div class="c-light-grey-box">
              <!-- 添加的输入列表 -->
              <div class="list">
                <div
                  class="cell"
                  v-for="(l, sindex) in data.list"
                  :key="sindex"
                >
                  <div class="icon-wrap">
                    <div class="icon">
                      <i class="iconfont icon-yingyongguanli"></i>
                    </div>
                    {{ l.name }}
                  </div>
                  <!-- <div class="brief">2Item(s)</div> -->
                  <div
                    class="line-box"
                    :class="'line-box-' + sindex"
                    v-if="sindex > 0"
                  ></div>
                </div>
              </div>
              <div
                class="flex-l c-button"
                @click="openEntry(index)"
                v-if="data.id > 0"
              >
                <el-button
                  class="mr10"
                  size="small"
                  type="success"
                  :icon="Plus"
                  circle
                  :disabled="!(data.id > 0)"
                />
                添加输入
              </div>
            </div>
            <div class="c-light-grey-box">
              <div class="c-pro-cell">
                <div class="c-index">{{ index + 1 }}</div>
                <div class="name-box">
                  <div class="name">
                    {{ data.name }}
                    <div class="brief"></div>
                  </div>
                  <div class="out">产出物-名称</div>
                  <div class="c-pro-brief">
                    <div>工序名称：XX</div>
                    <div>产出物名称：XX</div>
                    <div>实际使用的数量：XX</div>
                    <div>产出物数量：XX</div>
                    <div>产出物单位：XXXXXXX</div>
                  </div>
                </div>
                <div class="line-box-name"></div>
              </div>
              <div
                class="flex-l c-button mt10"
                v-if="index == modalData.product.length - 1"
                @click="openProcess"
              >
                <el-button
                  class="mr10"
                  size="small"
                  type="success"
                  :icon="Plus"
                  circle
                  plain
                />添加工序
              </div>
              <div class="c-box-dash"></div>
            </div>
            <div class="c-light-grey-box">
              <div
                class="list"
                v-for="(l, oindex) in data.listOut"
                :key="oindex"
              >
                <div class="cell">
                  <div class="icon-wrap">
                    <div class="icon">
                      <i class="iconfont icon-yingyongguanli"></i>
                    </div>
                    {{ l }}
                  </div>
                  <div class="brief"></div>
                  <!-- <div class="brief">2Itmes</div> -->

                  <div
                    v-if="oindex > 0"
                    class="line-box-out"
                    :class="'line-box-out-' + oindex"
                  ></div>
                </div>
              </div>
              <div
                class="flex-l c-button"
                v-if="data.id > 0"
                @click="openOutput(index)"
              >
                <el-button
                  class="mr10"
                  size="small"
                  type="success"
                  :icon="Plus"
                  circle
                  :disabled="!(data.id > 0)"
                />添加输出
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 包装 -->
      <div class="flex-bt">
        <div class="c-left">
          <div class="c-blue-box">
            <i class="iconfont icon-baozhuangguige"></i>
            包装
          </div>
        </div>
        <div class="c-right">
          <div
            class="c-part"
            v-for="(data, index) in modalData.packing"
            :key="index"
          >
            <div class="c-light-grey-box">
              <!-- 添加的输入列表 -->
              <div class="list">
                <div
                  class="cell"
                  v-for="(l, sindex) in data.list"
                  :key="sindex"
                >
                  <div class="icon-wrap">
                    <div class="icon">
                      <i class="iconfont icon-yingyongguanli"></i>
                    </div>
                    {{ l.name }}
                  </div>
                  <!-- <div class="brief">2Item(s)</div> -->
                  <div
                    class="line-box"
                    :class="'line-box-' + sindex"
                    v-if="sindex > 0"
                  ></div>
                </div>
              </div>
              <div
                class="flex-l c-button"
                @click="openEntry(index)"
                v-if="data.id > 0"
              >
                <el-button
                  class="mr10"
                  size="small"
                  type="success"
                  :icon="Plus"
                  circle
                  :disabled="!(data.id > 0)"
                />
                添加输入
              </div>
            </div>
            <div class="c-light-grey-box">
              <div class="c-pro-cell">
                <div class="c-index">{{ index + 1 }}</div>
                <div class="name-box">
                  <div class="name">
                    {{ data.name }}
                    <div class="brief"></div>
                  </div>
                  <div class="out">产出物-名称</div>
                  <div class="c-pro-brief">
                    <div>工序名称：XX</div>
                    <div>产出物名称：XX</div>
                    <div>实际使用的数量：XX</div>
                    <div>产出物数量：XX</div>
                    <div>产出物单位：XXXXXXX</div>
                  </div>
                </div>
                <div class="line-box-name"></div>
              </div>
              <div
                class="flex-l c-button mt10"
                v-if="index == modalData.packing.length - 1"
                @click="openProcess"
              >
                <el-button
                  class="mr10"
                  size="small"
                  type="success"
                  :icon="Plus"
                  circle
                  plain
                />添加工序
              </div>
              <div class="c-box-dash" v-if="modalData.packing.length > 1"></div>
            </div>
            <div class="c-light-grey-box">
              <div
                class="list"
                v-for="(l, oindex) in data.listOut"
                :key="oindex"
              >
                <div class="cell">
                  <div class="icon-wrap">
                    <div class="icon">
                      <i class="iconfont icon-yingyongguanli"></i>
                    </div>
                    {{ l }}
                  </div>
                  <div class="brief"></div>
                  <!-- <div class="brief">2Itmes</div> -->

                  <div
                    v-if="oindex > 0"
                    class="line-box-out"
                    :class="'line-box-out-' + oindex"
                  ></div>
                </div>
              </div>
              <div
                class="flex-l c-button"
                v-if="data.id > 0"
                @click="openOutput(index)"
              >
                <el-button
                  class="mr10"
                  size="small"
                  type="success"
                  :icon="Plus"
                  circle
                  :disabled="!(data.id > 0)"
                />添加输出
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- <el-button @click="openFactor">添加因子</el-button> -->
    </div>
  </div>
  <createProcessVue
    :show="showProcess"
    @close="showProcess = false"
    @confirm="saveProcess"
  ></createProcessVue>
  <createEntryVue
    :show="showEntry"
    :process="curProcess"
    @close="showEntry = false"
    @confirm="saveEntry"
  ></createEntryVue>
  <createOutputVue
    :show="showOutput"
    :process="curProcess"
    @close="showOutput = false"
    @confirm="saveOutput"
  ></createOutputVue>
</template>

<script setup>
import {
  defineProps,
  defineEmits,
  watch,
  ref,
  reactive,
  getCurrentInstance,
  onMounted,
} from 'vue'
import { Plus, Delete, DocumentCopy, Download } from '@element-plus/icons-vue'

//   const type

import { useRouter } from 'vue-router'
// 接口数据样例 测试数据, 展示和保存都是它
const modalData = {
  material: [
    {
      id: '1', //必须有id，才可以添加输入输出，没有id表示未保持
      name: 'RE5012005030',
      list: [
        { id: 1, name: '墙条铝材/轨道铝材/挡水铝材/拉手' },
        {
          id: 2,
          name: '滑轮锌合金部分/滑轮卡缓冲片/墙条轨道固定件/墙条固定座',
        },
        { id: 3, name: '缓关器/滑轮POM部分' },
        { id: 4, name: '挡水条/CE贴纸' },
        { id: 5, name: '机械螺钉/自攻螺钉/螺母/内六角扳手' },
        { id: 6, name: '桶袋/墙条轨道连接垫片/向上箭头/编号贴纸/到港地贴纸' },
        { id: 7, name: '纸箱' },
        {
          id: 8,
          name: '滑轮ABS部分/轮孔盖帽/轨道装饰盖/挡水铝材装饰盖/门导/定位块',
        },
        { id: 9, name: '膨胀螺丝' },
        { id: 10, name: '质保卡/说明书' },
        { id: 10, name: '滑轮轴承钢部分' },
      ],
      listOut: [
        { id: 1, name: '废气' },
        { id: 12, name: '废水' },
        { id: 11, name: '固废' },
        { id: 3, name: '危险废物' },
      ],
    },
    {
      name: 'RE5012005001',
      list: [
        { id: 1, name: '钢化平玻' },
        { id: 2, name: '包角/贴纸' },
        { id: 3, name: '纸箱' },
      ],
      listOut: [],
    },
    {
      name: 'RE5A08005001',
      list: [
        { id: 1, name: '钢化平玻' },
        { id: 2, name: '包角' },
      ],
      listOut: [],
    },
  ],
  product: [
    {
      name: 'RE5012005030',
      list: [
        { name: '铝', id: 11 },
        { name: '挡水条', id: 21 },
        { name: '纸箱', id: 31 },
      ],
      listOut: [],
    },
    {
      name: 'RE5012005001',
      list: [
        { id: 1, name: '钢化平玻' },
        { name: '纸箱', id: 31 },
      ],
      listOut: [],
    },
    {
      name: 'RE5A08005001',
      list: [
        { id: 1, name: '钢化平玻' },
        { name: '纸箱', id: 31 },
      ],
      listOut: [],
    },
  ],
  packing: [
    {
      name: 'RE5A08005001',
      list: [
        { id: 1, name: '钢化平玻' },
        { name: '纸箱', id: 31 },
      ],
      listOut: [],
    },
  ],
}

/**
 * 获取路由参数
 */
const router = useRouter()

const goBack = () => {
  router.go(-1)
}
const query = ref({})

const getModalData = () => {
  console.log(modalData)
}

onMounted(() => {
  query.value = router.currentRoute.value.query
  getModalData()
  // 存id
  console.log(query)
})
const curProcess = ref({})
/**
 * 添加工序
 */
const showProcess = ref(false)
const openProcess = () => {
  showProcess.value = true
}
const saveProcess = (form) => {
  // 保存成功刷新模型数据
  getModalData()
  console.log(form)
  showProcess.value = false
}
/**
 * 添加输入
 */
const showEntry = ref(false)
const openEntry = (index) => {
  curProcess.value = modalData[index]
  showEntry.value = true
}
const saveEntry = () => {
  showEntry.value = false
}

/**
 * 添加输出
 */
const showOutput = ref(false)
const openOutput = (index) => {
  curProcess.value = modalData[index]
  showOutput.value = true
}
const saveOutput = () => {
  showOutput.value = false
}
</script>
<script>
import createProcessVue from './components/create-process.vue'
import createEntryVue from './components/create-entry.vue'
import createOutputVue from './components/create-output.vue'

export default {
  components: {
    createProcessVue,
    createEntryVue,
    createOutputVue,
  },
}
</script>
<style lang="scss" scoped>
.c-back {
  color: #1f4b3f;
  font-weight: bold;
}
.c-title {
  line-height: 51px;
  background: #ffffff;
  border-radius: 6px;
  padding: 0 33px;
  font-weight: 400;
  font-size: 14px;
  color: #000000;
}
.c-blue-box,
.c-white-box,
.c-light-grey-box {
  min-height: 143px;
  border-radius: 9px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 16px 56px;
  position: relative;
  z-index: 1;
}

.c-blue-box {
  height: 100%;
  background: #f2f8f1;
  .sub-title {
    color: #c4c6c9;
    // font-size: 12px;
  }
}
.c-white-box {
  background: #fff;
}
.c-light-grey-box {
  background: #f5f5f5;

  .c-button {
    color: #1f4b3f;
  }
  .c-pro-cell {
    width: 100%;
    background: #ffffff;
    line-height: 28px;
    border: 1px solid #d1d5dc;
    position: relative;
    border-radius: 8px;
    z-index: 5;
    .c-index {
      width: 21px;
      height: 21px;
      background: #ffffff;
      border: 1px solid #d1d5dc;
      font-size: 14px;
      color: #474a4f;
      line-height: 21px;
      text-align: center;
      position: absolute;
      top: -10px;
      left: 50%;
      transform: translateX(-10px);
      border-radius: 50%;
      z-index: 3;
    }
    .name-box {
      border-radius: 8px;
      padding: 9px 12px;
      position: relative;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: #ffffff;
      z-index: 2;
    }
    .name {
      display: flex;
      justify-content: space-between;
    }
    .out {
      font-size: 12px;
      color: #939393;
    }
    &:hover .c-pro-brief {
      display: block;
    }
  }
}
.c-left {
  flex: 136px 0 0;
  padding-right: 20px;
  min-height: 143px;
  .c-blue-box {
    padding: 0;
  }
}
.c-right {
  flex: 1 0 0;
  .c-part {
    min-height: 143px;
    display: flex;
    justify-content: space-between;
    .c-box-dash {
      position: absolute;
      top: 0;
      height: 100%;
      border-left: 2px dashed #58b17d;
    }
    &:nth-child(1) .c-box-dash {
      height: 50%;
      transform: translateY(100%);
    }
    &:last-child .c-box-dash {
      height: 50%;
    }
  }
  .c-blue-box {
    width: calc(33.33% - 10px);
  }
  .c-light-grey-box {
    width: calc(33% - 10px);
    z-index: 2;
  }
  .c-light-grey-box:nth-child(3) {
    z-index: 1;
  }
}
.icon-chanpin {
  color: #009b4d;
  font-size: 18px;
  padding-right: 18px;
}
.icon-shengchanguanli,
.icon-baozhuangguige {
  color: #000;
  font-weight: bold;
}
.list {
  width: 100%;
  .cell {
    width: 100%;
    display: flex;
    line-height: 1.5;
    height: 48px;
    background: #ffffff;
    border-radius: 8px;
    font-size: 14px;
    color: #000000;
    margin-bottom: 15px;
    padding: 0 12px;
    justify-content: space-between;
    align-items: center;
    position: relative;
    .icon-wrap {
      display: flex;
      justify-content: left;
      align-items: center;
      .icon {
        width: 27px;
        height: 27px;
        line-height: 27px;
        text-align: center;
        background: #fff2f9;
        border-radius: 8px;
        color: #ff7e7e;
        margin-right: 8px;
      }
    }

    .brief {
      font-size: 12px;
      color: #939393;
    }
  }
  .line-box {
    height: 64px;
    width: 34px;
    border-right: 2px solid #58b17d;
    border-bottom: 2px solid #58b17d;
    position: absolute;
    right: -34px;
    top: -39px;
  }
  .line-box-1 {
    border-top: 2px solid #58b17d;
  }
  .line-box-out {
    height: 64px;
    width: 34px;
    border-left: 2px solid #58b17d;
    border-bottom: 2px solid #58b17d;
    position: absolute;
    left: -34px;
    top: -39px;
  }
  .line-box-out-1 {
    border-top: 2px solid #58b17d;
  }
}
.line-box-name {
  position: absolute;
  top: 50%;
  left: -101px;
  right: -101px;
  border-bottom: 2px solid #58b17d;
  z-index: 1;
}
.c-pro-brief {
  display: none;
  position: absolute;
  left: 106%;
  width: 200px;
  padding: 6px 15px;
  background: rgba(0, 0, 0, 0.6) !important;
  line-height: 24px;
  border-radius: 8px;
  top: 50%;
  transform: translateY(-50%);
  color: #fff;
  &:before {
    display: block;
    left: -12px;
    content: '';
    position: absolute;
    border-style: solid;
    border-color: transparent rgba(0, 0, 0, 0.6) transparent transparent;
    border-width: 6px;
    top: 50%;
    transform: translateY(-3px);
  }
}
</style>
