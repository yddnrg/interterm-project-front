<template>
  <div class="write-container">
    <h1 id="inActiveTime" style="display: none;" />
    <div v-if="writeStatus == 0" class="title-icon-view">
      <div class="icon-view-error">
        <i class="el-icon-close all-icon" />
      </div>
      <p style="text-align: center;">
        <span>问卷不存在或未开放</span>
      </p>
    </div>
    <div v-if="writeStatus == 1">
      <project-form
        v-if="projectConfig.projectKey"
        :project-config="projectConfig"
        @submit="submitForm"
      />
    </div>
    <div v-if="writeStatus == 2" class="title-icon-view">
      <div class="icon-view-success">
        <i class="el-icon-check all-icon" />
      </div>
      <p style="text-align: center;">
        <span>您已完成本次填写，感谢您的帮助与支持</span>
      </p>
      <el-button
        v-if="project.questionnaireType == 1"
        type="primary"
        @click="openPublicResultHandle"
      >
        查看数据
      </el-button>
      <el-button
        v-if="project.questionnaireType == 3"
        type="primary"
        @click="openExamResultHandle"
      >
        查看考试结果
      </el-button>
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
      secretKey: "",
    };
  },
  async created() {
    this.secretkey = this.$route.params.key;
    this.turnKey();
    this.queryProjectSetting();
  },
  methods: {
    turnKey() {
      this.$axios
        .post(`/api/turn_key`, { secretKey: this.secretKey })
        .then((res) => {
          this.projectConfig.projectKey = res.data.data.QuestionnaireID;
        });
    },
    queryProjectSetting() {
      if (this.projectKey) {
        this.$axios
          .post(`/api/questionnaire_info`, {
            qid: this.projectConfig.projectKey,
          })
          .then((res) => {
            console.log("questionnaire info");
            console.log(res);
            this.project = res.data.data.Questionnaire;
            this.writeStatus = this.project.status == 0 ? 0 : 1;
          });
      } else {
        this.writeStatus = 0;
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
      console.log(data.formModel);
      console.log(data.labelFormModel);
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
.write-container {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
}

.title-icon-view {
  display: flex;
  align-items: center;
  align-content: center;
  justify-content: center;
  flex-direction: column;
  height: 100%;
  width: 100%;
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
</style>
