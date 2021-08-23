<template>
  <el-table :data="tableInfo" stripe style="width: 800px">
    <el-table-column align="center" prop="name" label="选项" width="250"> </el-table-column>
    <el-table-column align="center" prop="num" label="人数" width="150"> </el-table-column>
    <el-table-column align="center" prop="per" label="比例">
      <template slot-scope="scope">
        <el-progress width="50%" :text-inside="true" :stroke-width="20" :percentage="scope.row.per"></el-progress>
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
    let sumup = eval(this.chartInfo.Data.join("+"));
    for (let i = 0; i < this.chartInfo.xData.length; i++) {
      this.tableInfo[i] = { name: this.chartInfo.xData[i], num: this.chartInfo.Data[i], per: Math.round(this.chartInfo.Data[i] *100 / sumup) };
    }
  },
};
</script>

<style></style>
