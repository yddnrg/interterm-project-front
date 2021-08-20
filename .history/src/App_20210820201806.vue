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
  background-color: black;
}
</style>
