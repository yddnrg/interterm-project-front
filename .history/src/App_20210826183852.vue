<template>
  <div class="APP">
    <Nav></Nav>
    <router-view />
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
}
.body {
  background-color: #f6f6f6;
  height: 100%;
}
</style>
