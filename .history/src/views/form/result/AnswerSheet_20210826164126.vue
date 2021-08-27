<template>
  <div class="nav">
    <div class="answerSheetMain">
      <el-table :data="answerSheet" border style="width: 100%">
        <el-table-column fixed prop="id" label="ID" width="150"> </el-table-column>
        <el-table-column prop="time" label="时间" width="300"> </el-table-column>
        <el-table-column prop="name" label="作答者" width="200"> </el-table-column>
        <el-table-column fixed="right" label="查看问卷" width="100">
          <template slot-scope="scope">
            <el-button @click="checkInfo(scope.row)" type="text">查看</el-button>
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
            answerSheet:[
                {

                }
            ]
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
