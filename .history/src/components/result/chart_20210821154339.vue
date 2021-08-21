<template>
  <div style="width:500px; height:500px" ref="chart"></div>
</template>

<script>
//import echart
import 'echarts/lib/component/grid'
let Echarts = require("echarts/lib/echarts");
require("echarts/lib/chart/bar");

export default {
  name: "chart",
  data() {
    return {
      chart: null,
    };
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      //初始化，关联到div
      this.chart = Echarts.init(this.$refs.chart);
      let option = {
        xAxis: { type: "category", data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] }, //X轴
        yAxis: { type: "value" }, //Y轴
        series: [{ data: [120, 200, 150, 80, 70, 110, 130], type: "bar" }],
      };
      //set option for chart
      this.chart.setOption(option);
    },
  },
};
</script>

<style></style>
