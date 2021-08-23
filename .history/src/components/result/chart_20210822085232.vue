<template>
  <div style="width:500px; height:500px" ref="chart"></div>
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
  },
  methods: {
    init() {
      //初始化，关联到div
      this.chart = Echarts.init(this.$refs.chart);
      console.log(this.chartInfo);
      if (this.chartInfo.type == "bar") {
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
      } else if (this.chartInfo.type == "pie") {
        let tmp = [];
        for (var i = 0; i < this.chartInfo.xData.length; i++) {
          tmp[i] = { value: this.chartInfo.Data[i], name: this.chartInfo.xData[i] };
        }
        console.log(tmp);
        this.chart.setOption({
          tooltip: {},
        //   visualMap: {
        //     // 不显示 visualMap 组件，只用于明暗度的映射
        //     show: false,
        //     // 映射的最小值为 80
        //     min: 80,
        //     // 映射的最大值为 600
        //     max: 600,
        //     inRange: {
        //       // 明暗度的范围是 0 到 1
        //       colorLightness: [0, 1],
        //     },
        //   },
          series: [
            {
              radius: "55%",
              //   这行注释取消就是南丁格尔玫瑰图
              //   roseType: "angle",
              type: "pie",
              data: tmp,
              itemStyle: {
                normal: {
                  color: "#c23531",
                  shadowBlur: 200,
                  shadowColor: "rgba(0, 0, 0, 0.5)",
                },
              },
            },
          ],
        });
      } else if (this.chartInfo.type == "line") {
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
      } else if (this.chartInfo.type == "loop") {
        let tmp = [];
        for (var i = 0; i < this.chartInfo.xData.length; i++) {
          tmp[i] = { value: this.chartInfo.Data[i], name: this.chartInfo.xData[i] };
        }
        console.log(tmp);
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
};
</script>

<style></style>
