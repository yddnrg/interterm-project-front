<template>
  <div>
    <el-container class="nav">
      <el-header class="head">
        <el-row>
          <el-col :span="10"><h3>序号：{{id}}</h3></el-col>
          <el-col :span="14"><h3>作答时间：{{time}}</h3></el-col>
        </el-row>
      </el-header>
      <el-main class="main">
        <div v-for="item in questions">
          <el-divider></el-divider>
          <div class="qHead">
            <div v-if="item.isRequired" style="display: inline"><span style="color: red;">*</span></div>
            <h4>第{{ item.id }}题：</h4>
            {{ item.topic }} [{{ item.type }}题]<br />
          </div>
          <div class="text">
            {{item.text}}
          </div>
        </div>
      </el-main>
      <el-footer style="padding-top: 20px">
        <el-button type="primary" plain onclick="javascript:history.back();">返回前页</el-button>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
  export default {
    name: "Result",
    mounted() {
      this.$axios.post('/api/questionnaire/personal_answer', {
        params: {
          questionnaireID: this.qid,
          aid: this.userID,
        }
      })
      .then((response) => {
        console.log(response.data.data);
        this.time = response.data.time;
        this.questions = response.data.questions;
      })
      .catch((error) => {
        console.log(error);
      });
    },
    data () {
      return {
        qid: this.$route.query.qid,
        id: this.$route.query.aid,
        time: '',
        questions: [],
        // [
        //   {
        //     id: 1,
        //     topic: '姓名',
        //     type: '填空',
        //     text: 'jyx',
        //     isRequired: true,
        //   },
        //   {
        //     id: 2,
        //     topic: '性别',
        //     type: '单选',
        //     text: 'F',
        //     isRequired: true,
        //   },
        //   {
        //     id: 3,
        //     topic: '喜欢的水果',
        //     type: '多选',
        //     text: '西瓜 草莓',
        //     isRequired: true,
        //   },
        //   {
        //     id: 4,
        //     topic: '讨厌的水果',
        //     type: '多选',
        //     text: '苹果',
        //     isRequired: true,
        //   },
        //   {
        //     id: 5,
        //     topic: '你对苹果的喜爱程度',
        //     type: '评分',
        //     text: '2',
        //     isRequired: true,
        //   },
        //   {
        //     id: 6,
        //     topic: '你喜欢的其他水果',
        //     type: '填空',
        //     text: '车厘子',
        //     isRequired: false,
        //   }
        // ],
      }
    }
  }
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
  padding-bottom: 20px;
  width: 600px;
  text-align: center;
}

.qHead h4 {
  display: inline;
}

.text {
  padding-top: 20px;
  color: #409EFF;
}

</style>