<template>
  <div class="index">
    <!-- <div class="indexPage"></div> -->
    <div class="indexMain">
      index
    </div>
    <chart :chartInfo="chartInfo"></chart>
    <result-table :chartInfo="chartInfo"></result-table>
  </div>
</template>

<script>
import chart from "../components/result/chart.vue";
import resultTable from "../components/result/resultTable.vue";
export default {
  components: { chart, resultTable },
  data() {
    return {
      chartInfo: {
        //   柱状bar,饼pie,条形line,环loop
        type: "pie",
        xData: ["A", "B", "C", "D"],
        yData: [],
        Data: [5, 20, 36, 10],
        percent: [0.07, 0.28, 0.5, 0.14],
      },
    };
  },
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
