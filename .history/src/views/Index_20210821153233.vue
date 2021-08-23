<template>
  <div class="index">
    <!-- <div class="indexPage"></div> -->
    <div class="indexMain">
      index
    </div>
    <chart></chart>
  </div>
</template>

<script>
import chart from "../components/result/chart.vue";
import chart from "../components/result/chart.vue";
export default {
  components: { chart },
};
</script>

<style>
.index {
  margin-top: 10px;
  height: 200vh;
}
.indexPage {
  position: absolute;
  top: -100vh;
  left: -100px;
  width: 150vw;
  height: 150vh;
  border-radius: 0 280px;
  transform: rotate(-22deg);
  background: linear-gradient(60deg, #1e53f4, #1e53f4, #30cffd, #30cffd, #30cffd);
  z-index: -1;
}
</style>
