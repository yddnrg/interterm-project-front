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
      answerSheet: [{}],
    };
  },
  mounted() {
      this.$axios
      .post("/api/questionnaire/answerlist", {
        questionnaireID: this.$route.query.qid,
        // questionnaireID: 1,
      })
      .then((Response) => {
        if (Response.data.status != 0) {
          this.$message({
            message: Response.data.msg,
            type: "error",
          });
        } else {
          this.questionnaire = Response.data.data.questionnaire;
          console.log("here");
          console.log(this.questionnaire.questions[0].data);
        }
      });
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
  margin: 0 auto;
  padding: 50px;
}
</style>
