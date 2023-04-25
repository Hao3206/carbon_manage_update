<template>
  <!-- 头部 -->
  <carbonHeader />
  <!-- 侧边栏 -->
  <carbonAside />
  <!-- 面包屑 -->
  <breadcrumbs />
  <!-- 主内容 -->
  <div class="l-container">
    <div class="main-wrap"><router-view></router-view></div>
  </div>
</template>

<script>
import carbonAside from "./components/aside.vue";
import carbonHeader from "./components/l-header.vue";
import breadcrumbs from "./components/bread.vue";
// import container from "./components/container.vue";
import urls from "@/config";
export default {
  name: "layout",
  components: {
    carbonAside,
    carbonHeader,
    // container,
    breadcrumbs,
  },
  data() {
    return {
      s: "",
    };
  },
  created() {
    this.s = urls[process.env.NODE_ENV];
  },
};
</script>
<style>
.l-container {
  min-width: 1772px;
  width: 100%;
  /* padding-left: 200px; */
  padding-left: 300px;
  padding-top: 60px;
}
.main-wrap {
  padding-right: 20px;
  padding-bottom: 20px;
}
</style>
