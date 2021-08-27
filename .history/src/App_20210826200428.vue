<template>
  <div class="APP">
    <Nav></Nav>
    <router-view />
    <!-- <div style="padding-top:60px">
        <el-divider></el-divider>
    </div> -->
  </div>
</template>

<script>
import Nav from "./components/Nav.vue";

export default {
  components: {
    Nav,
  },
};
</script>

<style lang="scss">
.APP {
  background-color: #f6f6f6;
  min-height: 100vh;
}
</style>
