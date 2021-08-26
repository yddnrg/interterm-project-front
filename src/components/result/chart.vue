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
    window.onresize = function() {
      Echarts.resize();
    };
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
            data: this.chartInfo.xdata,
          },
          yAxis: {},
          series: [
            {
              type: "bar",
              data: this.chartInfo.data,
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
        console.log(this.chartInfo.xdata)
        for (var i = 0; i < this.chartInfo.xdata.length; i++) {
          tmp[i] = { value: this.chartInfo.data[i], name: this.chartInfo.xdata[i] };
        }
        this.chart.setOption({
          tooltip: {},
          series: [
            {
              radius: "70%",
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
            data: this.chartInfo.xdata,
          },
          series: [
            {
              type: "bar",
              data: this.chartInfo.data,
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
        for (var i = 0; i < this.chartInfo.xdata.length; i++) {
          tmp[i] = { value: this.chartInfo.data[i], name: this.chartInfo.xdata[i] };
        }
        this.chart.setOption({
          tooltip: {},
          series: [
            {
              radius: ["40%", "70%"],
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
  //计算属性获取值
  computed: {
    chartType() {
      return this.chartInfo.showType;
    },
  },
  //监听变化 销毁 重新加载
  watch: {
    chartType(newC, oldC) {
      this.chart.dispose();
      this.init();
    },
  },
};
</script>

<style></style>
