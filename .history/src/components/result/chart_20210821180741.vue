<template>
  <div style="width:500px; height:500px" ref="chart"></div>
</template>

<script>
//import echart
let Echarts = require("echarts/lib/echarts");
require("echarts/lib/chart/bar");

export default {
  props: ["chartInfo"],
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
      console.log(this.chartInfo);
      if (this.chartInfo.type == "bar") {
        let option = {
          tooltip: {},
          xAxis: {
            data: this.chartInfo.xData,
          },
          yAxis: {},
          series: [
            {
              type: this.chartInfo.type,
              data: this.chartInfo.Data,
            },
          ],
        };
      }

      //set option for chart
      this.chart.setOption(option);
    },
  },
};
</script>

<style></style>
