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
    console.log(this.chartInfo);
    for (let i = 0; i < this.chartInfo.xData.length; i++) {
      this.tableInfo[i] = { name: this.chartInfo.xData[i], num: this.chartInfo.Data[i], per: Math.round((this.chartInfo.Data[i] * 100) / this.chartInfo.num) };
    }
  },
  methods: {
    getSummaries(param) {
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "总价";
          return;
        } else if (index === 1) {
          sums[index] = this.chartInfo.num;
          return;
        }
        return sums;
      });
    },
  },
};
</script>

<style></style>
