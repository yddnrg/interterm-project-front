<template>
  <div class="nav">
    <div class="answerSheetMain">
      <el-table :data="answerSheet" border style="width: 100%">
        <el-table-column fixed prop="date" label="日期" width="150"> </el-table-column>
        <el-table-column prop="name" label="姓名" width="120"> </el-table-column>
        <el-table-column prop="province" label="省份" width="120"> </el-table-column>
        <el-table-column prop="city" label="市区" width="120"> </el-table-column>
        <el-table-column prop="address" label="地址" width="300"> </el-table-column>
        <el-table-column prop="zip" label="邮编" width="120"> </el-table-column>
        <el-table-column fixed="right" label="操作" width="100">
          <template slot-scope="scope">
            <el-button @click="handleClick(scope.row)" type="text" size="small">查看</el-button>
            <el-button type="text" size="small">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
export default {
    data() {
        return {
            answerSheet:[]
        }
    },
};
</script>

<style scoped>
.nav {
  background-color: #ffffff;
  margin: 50px 200px 0;
  padding-bottom: 15px;
  height: 100%;
}

.answerSheetMain {
  margin-top: 50px;
  background-color: white;
  border-radius: 5px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  height: 100%;
}
</style>
