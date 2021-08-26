<template>
  <el-table :data="tableInfo" show-summary :summary-method="getSummaries" style="width: 80%;margin-left: 10%;height: 90%;margin-top: 20px;margin-bottom: 40px">
    <el-table-column align="center" prop="name" label="选项" width="200"> </el-table-column>
    <el-table-column align="center" prop="num" label="人数" width="150"> </el-table-column>
    <el-table-column align="center" prop="per" label="比例">
      <template slot-scope="scope">
        <el-progress :text-inside="true" :stroke-width="20" :percentage="scope.row.per"></el-progress>
      </template>
    </el-table-column>
  </el-table>
</template>

<script>
export default {
  props: ["chartInfo"],
  name: "resultTable",
  data() {
    return {
      tableInfo: [],
    };
  },
  mounted() {
    // console.log(this.chartInfo);
    for (let i = 0; i < this.chartInfo.xdata.length; i++) {
      this.tableInfo[i] = { name: this.chartInfo.xdata[i], num: this.chartInfo.data[i], per: Math.round((this.chartInfo.Data[i] * 100) / this.chartInfo.answerNumber) };
    }
  },
  methods: {
    getSummaries(param) {
      const sums = [];
      sums[0] = "本题有效填写人数";
      sums[1] = this.chartInfo.answerNumber;
      return sums;
    },
  },
};
</script>

<style>
.el-table__footer-wrapper {
  font-weight: bold;
}
</style>
