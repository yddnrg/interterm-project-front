<template>
  <div>
    <el-container class="nav">
      <el-header class="head">
        <el-row>
          <el-col :span="10"
            ><h3>序号：{{ id }}</h3></el-col
          >
          <el-col :span="14"
            ><h3>作答时间：{{ time }}</h3></el-col
          >
        </el-row>
        <el-row>
          <el-col :span="12"
            >共{{ questions.length }}题，答对{{ correct }}题</el-col
          >
          <el-col :span="12">共{{ totalScore }}分，得分：{{ score }}</el-col>
        </el-row>
      </el-header>
      <el-main class="main">
        <div v-for="item in questions">
          <el-divider></el-divider>
          <div class="qHead">
            <div v-if="item.isRequired" style="display: inline">
              <span style="color: red;">*</span>
            </div>
            <div v-else style="display: inline">&nbsp;</div>
            <h4>第{{ item.id }}题：</h4>
            {{ item.topic }} [{{ item.type }}题]({{ item.score }}分)<br />
          </div>
          <div v-if="item.text === item.answer" class="green">你的答案：{{ item.text }}</div>
          <div v-else class="red">你的答案：{{ item.text }}</div>
          <div class="answer">参考答案：{{ item.answer }}</div>
        </div>
      </el-main>
      <el-footer style="padding-top: 20px">
        <el-button type="primary" plain onclick="javascript:history.back();"
          >返回前页</el-button
        >
      </el-footer>
    </el-container>
  </div>
</template>

<script>
export default {
  name: "ExamResult",
  mounted() {
    this.$axios.get('/api/test_result', {
      params: {
        questionnaireID: this.qid,
        userID: this.id,
      }
    })
    .then((response) => {
      console.log(response.data);
      this.time = response.data.time;
      this.totalScore = response.data.totalScore
      this.score = response.data.score
      this.correct = response.data.correct
      this.questions = response.data.questions;
    })
    .catch((error) => {
      console.log(error);
    });
  },
  data() {
    return {
      qid: this.$route.query.qid,
      id: this.$route.query.aid,
      time: "",
      totalScore: 0,
      score: 0,
      correct: 0,

      questions: [
      //本地测试数据  
      // {
        //   id: 1,
        //   topic: "姓名",
        //   type: "填空",
        //   text: "jyx",
        //   answer: "zxc",
        //   score: 10,
        //   isRequired: true,
        // },
        // {
        //   id: 2,
        //   topic: "性别",
        //   type: "单选",
        //   options: ["A", "B", "C", "F"],
        //   text: "F",
        //   answer: "F",
        //   score: 10,
        //   isRequired: true,
        // },
        // {
        //   id: 3,
        //   topic: "喜欢的水果",
        //   type: "多选",
        //   options: ["西瓜", "草莓", "苹果"],
        //   text: "西瓜 草莓",
        //   answer: "西瓜 草莓 苹果",
        //   score: 10,
        //   isRequired: true,
        // },
      ],
    };
  },
};
</script>

<style scoped>
.nav {
  background-color: #ffffff;
  margin: 60px 300px 0;
  padding-bottom: 20px;
  height: 100%;
}

.main {
  width: 90%;
}

.head {
  padding-top: 60px;
  padding-bottom: 50px;
  width: 600px;
  text-align: center;
}

.qHead h4 {
  display: inline;
}

.green {
  padding-top: 20px;
  color: #0db645;
}

.red {
  padding-top: 20px;
  color: #da1e1ede;
}
</style>
