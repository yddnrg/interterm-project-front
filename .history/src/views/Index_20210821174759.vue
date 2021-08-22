<template>
  <div class="index">
    <!-- <div class="indexPage"></div> -->
    <div class="indexMain">
      index
    </div>
    <chart :chartInfo="chartInfo"></chart>
  </div>
</template>

<script>
import chart from "../components/result/chart.vue";
export default {
  components: { chart },
  data() {
    return {
      chartType: "bar",
      chartInfo: [{
        type: this.chartType,
        xData: {
          data: ["衬衫", "羊毛衫", "雪纺衫", "裤子", "高跟鞋", "袜子"],
        },
        yData: {
          data: [],
        },
        Data: {
          data: [5, 20, 36, 10, 10, 20],
        },
      }],
    };
  },
};
console.log(this.chartType)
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
