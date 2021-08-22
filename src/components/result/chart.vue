<template>
  <div style="width:100%; height:300px" ref="chart"></div>
</template>

<script>
//import echart
let Echarts = require("echarts/lib/echarts");
require("echarts/lib/chart/bar");
require("echarts/lib/chart/pie");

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
<<<<<<< HEAD
    window.onresize = function () {
      Echarts.resize()
    }
=======
    window.onresize = function() {
      Echarts.resize();
    };
>>>>>>> zky
  },
  methods: {
    init() {
      //初始化，关联到div
      this.chart = Echarts.init(this.$refs.chart);
      console.log(this.chartInfo);
      if (this.chartInfo.showType == "bar") {
        this.chart.setOption({
          tooltip: {},
          xAxis: {
            data: this.chartInfo.xData,
          },
          yAxis: {},
          series: [
            {
              type: "bar",
              data: this.chartInfo.Data,
              itemStyle: {
                normal: {
                  color: {
                    type: "linear",
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                      {
                        offset: 0,
                        color: "#2775b6", // 0% 处的颜色
                      },
                      {
                        offset: 1,
                        color: "#c3d7df", // 100% 处的颜色
                      },
                    ],
                    globalCoord: true, // 缺省为 false
                  },
                },
              },
            },
          ],
        });
      } else if (this.chartInfo.showType == "pie") {
        let tmp = [];
        for (var i = 0; i < this.chartInfo.xData.length; i++) {
          tmp[i] = { value: this.chartInfo.Data[i], name: this.chartInfo.xData[i] };
        }
        this.chart.setOption({
          tooltip: {},
          series: [
            {
              radius: "55%",
              //   这行注释取消就是南丁格尔玫瑰图
            //   roseType: "angle",
              type: "pie",
              data: tmp,
            },
          ],
        });
      } else if (this.chartInfo.showType == "line") {
        this.chart.setOption({
          tooltip: {},
          xAxis: {},
          yAxis: {
            data: this.chartInfo.xData,
          },
          series: [
            {
              type: "bar",
              data: this.chartInfo.Data,
              itemStyle: {
                normal: {
                  color: {
                    type: "linear",
                    x: 1,
                    y: 0,
                    x2: 0,
                    y2: 0,
                    colorStops: [
                      {
                        offset: 0,
                        color: "#2775b6", // 0% 处的颜色
                      },
                      {
                        offset: 1,
                        color: "#d0dfe6", // 100% 处的颜色
                      },
                    ],
                    globalCoord: true, // 缺省为 false
                  },
                },
              },
            },
          ],
        });
      } else if (this.chartInfo.showType == "loop") {
        let tmp = [];
        for (var i = 0; i < this.chartInfo.xData.length; i++) {
          tmp[i] = { value: this.chartInfo.Data[i], name: this.chartInfo.xData[i] };
        }
        this.chart.setOption({
          tooltip: {},
          series: [
            {
              radius: ["30%", "45%"],
              //   这行注释取消就是南丁格尔玫瑰图
            //   roseType: "angle",
              type: "pie",
              data: tmp,
            },
          ],
        });
      }
    },
  },
  computed: {
    chartType() {
      return this.chartInfo.showType;
    },
  },
  watch: {
    chartType(newC, oldC) {
      console.log(newC, oldC);
      this.chart.dispose();
      this.init();
    },
  },
};
</script>

<style></style>
