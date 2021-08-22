<template>
  <div style="width:500px; height:500px" ref="chart"></div>
</template>

<script>
//import echart
import "echarts/lib/component/grid";
import "echarts/lib/component/title";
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
        title: { text: "1" },
        tooltip: {},
        legend: {
          data: ["销量"],
        },
        xAxis: {
          data: ["衬衫", "羊毛衫", "雪纺衫", "裤子", "高跟鞋", "袜子"],
        },
        yAxis: {},
        series: [
          {
            name: "销量",
            type: "bar",
            data: [5, 20, 36, 10, 10, 20],
          },
        ],
      };
      //set option for chart
      this.chart.setOption(option);
    },
  },
};
</script>

<style></style>
