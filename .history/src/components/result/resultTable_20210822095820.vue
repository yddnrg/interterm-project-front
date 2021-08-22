<template>
  <el-table :data="chartInfo" stripe style="width: 800px">
    <el-table-column prop="xData" label="选项" width="300"> </el-table-column>
    <el-table-column prop="Data" label="人数" width="180"> </el-table-column>
    <el-table-column prop="percent" label="比例"> ---</el-table-column>
  </el-table>
</template>

<script>
export default {
  props: ["chartInfo"],
  name: "resultTable",
  mounted() {
    console.log(this.chartInfo);
  },
};
</script>

<style></style>
