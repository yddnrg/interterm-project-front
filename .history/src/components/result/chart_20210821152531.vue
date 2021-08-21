<template>
  <div class="chartContainer" ref="chart"></div>
</template>

<script>
//import echart
let Echarts = require("echarts/lib/echarts");
require("echarts/lib/chart/bar");

export default {
  name: "chart",
  data() {
    return {
      chart: null,
    };
  },
};
</script>

<style>
.chartContainer {
  width: 100%;
  height: 100%;
}
</style>
