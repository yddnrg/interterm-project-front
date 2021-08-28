<template>
  <div class="writeMain">
    <div class="write-container">
      <h1 id="inActiveTime" style="display: none;" />
      <div v-if="writeStatus == 0" class="title-icon-view">
        <div style="color:red" class="fillIcon">
          <i class="el-icon-circle-close"></i>
        </div>
        <div class="fillTextMain">
          <div style="background-color: color;" class="fillText">
            <h2><i class="el-icon-circle-check"></i>问卷不存在或未开放</h2>
          </div>
        </div>
        <!-- <div class="icon-view-error">
          <i class="el-icon-close all-icon" />
        </div>
        <h2 style="text-align: center;">
          <span>问卷不存在或未开放</span>
        </h2> -->
      </div>
      <div v-if="writeStatus == 1">
        <div v-if="onceFilled" class="havingFilled">
          <div class="fillIcon">
            <i class="el-icon-document-checked"></i>
          </div>
          <div class="fillTextMain">
            <div class="fillText">
              <h2><i class="el-icon-circle-check"></i>您已填写过该问卷</h2>
            </div>
          </div>
        </div>
        <div v-else>
          <project-form v-if="projectConfig.projectKey" :project-config="projectConfig" @submit="submitForm" />
        </div>
      </div>
      <div v-if="writeStatus == 2" class="title-icon-view">
        <div class="icon-view-success">
          <i class="el-icon-check all-icon" />
        </div>
        <p style="text-align: center;">
          <span>您已完成本次填写，感谢您的帮助与支持</span>
        </p>
        <el-button v-if="project.questionnaireType == 1" type="primary" @click="openPublicResultHandle">
          查看数据
        </el-button>
        <el-button v-if="project.questionnaireType == 3" type="primary" @click="openExamResultHandle">
          查看考试结果
        </el-button>
      </div>
    </div>
  </div>
</template>

<script>
import ProjectForm from "../preview/ProjectForm";

export default {
  name: "Write",
  components: {
    ProjectForm,
  },
  props: {},
  data() {
    return {
      inActiveTime: 0,
      project: {},
      projectConfig: {
        projectKey: "",
        preview: false,
        showBtns: true,
      },
      writeStatus: 0,
      onceFilled: true,
    };
  },
  mounted() {
    console.log(this.$store.state.isLogin);
    this.$axios.get("/api/my_info").then((response) => {
      console.log(response.data);
    });
  },
  created() {
    let key = this.$route.params.key;
    this.projectConfig.projectKey = key;
    this.queryProjectSetting();
  },
  methods: {
    queryProjectSetting() {
      this.$axios.post("/api/questionnaire_info", { qid: this.projectConfig.projectKey }).then((res) => {
        console.log("questionnaire info");
        console.log(res);
        this.project = res.data.data.Questionnaire;
        this.writeStatus = this.project.status == 0 ? 0 : 1;
      });
      this.project.questionnaireType = 1;
      //如果是投票问卷
      if (this.project.questionnaireType == 1) {
        //未登录
        if (!this.$store.state.isLogin) {
          this.$store.commit("setUrl", this.$route.params.key);
          this.$message({
            message: "投票问卷 请先登录",
            type: "warning",
            duration: 5000,
          });
          this.$router.push("/login");
        }
        //已登录
        else {
          this.$axios
            .post("/api/answer_record", {
              questionnaireID: this.projectConfig.projectKey,
              userID: this.$store.state.userID,
            })
            .then((response) => {
              console.log(response.data);
              if (!response.data.data.answerSituation) {
                this.onceFilled = true;
              }
            });
        }
      }
    },
    openPublicResultHandle() {
      let projectKey = this.projectConfig.projectKey;
      this.$router.replace({
        path: "/project/public/result",
        query: { projectKey },
      });
    },
    openExamResultHandle() {
      let projectKey = this.projectConfig.projectKey;
      this.$router.replace({
        path: "/project/exam/result",
        query: { projectKey },
      });
    },
    submitForm(data) {
      // 完成时间
      let inActiveTime = document.getElementById("inActiveTime").innerText;
      this.$api
        .post("/user/project/result/create", {
          completeTime: inActiveTime,
          projectKey: this.projectConfig.projectKey,
          originalData: data.formModel,
          processData: data.labelFormModel,
        })
        .then(() => {
          this.writeStatus = 2;
          if (this.userProjectSetting.submitJumpUrl) {
            setTimeout(() => {
              window.location.replace(this.userProjectSetting.submitJumpUrl);
            }, 1000);
          }
        });
    },
  },
};
</script>

<style lang="scss" scoped>
.writeMain {
  margin-top: 50px;
}

.write-container {
  margin: 0 auto;
  background-color: white;
  width: 80%;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.title-icon-view {
  margin-top: 50px;
  display: flex;
  align-items: center;
  align-content: center;
  justify-content: center;
  flex-direction: column;
  height: 100%;
  width: 100%;
  margin-bottom: 100px;
}

.icon-view-error {
  width: 59px;
  height: 59px;
  border-radius: 100px;
  background-color: #e61313;
  display: flex;
  align-content: center;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.icon-view-success {
  width: 59px;
  height: 59px;
  border-radius: 100px;
  background-color: #0076ff;
  display: flex;
  align-content: center;
  align-items: center;
  justify-content: center;
}

.all-icon {
  text-align: center;
  color: white;
  font-size: 30px;
}

.havingFilled {
  margin-top: 50px;
}

.fillIcon {
  color: #408efc;
  font-weight: bolder;
  font-size: 80px;
  text-align: center;
}

.fillText {
  text-align: center;
  background-color: #408efc;
  color: white;
}

.fillTextMain {
  margin: 0 auto;
  width: 30%;
  padding: 20px;
}
</style>
