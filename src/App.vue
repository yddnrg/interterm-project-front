<template>
<<<<<<< HEAD
  <div id="app">
    <div id="nav">
      <router-link to="/">Home</router-link> |
      <router-link to="/about">About</router-link> |
      <router-link to="/user">User</router-link>
    </div>
    <router-view/>
=======
  <div class="APP">
    <Nav></Nav>
    <router-view />
>>>>>>> zky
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
</style>
