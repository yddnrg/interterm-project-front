<template>
  <div class="APP">
    <Nav></Nav>
    <router-view v-if="isRouterAlive" />
  </div>
</template>

<script>
import Nav from "./components/Nav.vue";

export default {
  data() {
    return {
      isRouterAlive: true,
    };
  },
  components: {
    Nav,
  },
  provide() {
    return {
      reload: this.reload,
    };
  },
  methods: {
    reload() {
      this.isRouterAlive = false;
      this.$nextTick(function() {
        this.isRouterAlive = true;
      });
    },
  },
};
</script>

<style lang="scss">
.APP {
  background-color: #f6f6f6;
  min-height: 100vh;
  margin: -8px;
}
</style>
