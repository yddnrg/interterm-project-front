<template>
  <div class="writeMain">
    <div class="write-container">
      <h1 id="inActiveTime" style="display: none;" />
      <div v-if="writeStatus == 0" class="title-icon-view">
        <div style="color:red" class="fillIcon">
          <i class="el-icon-circle-close"></i>
        </div>
        <div class="fillTextMain">
          <div style="background-color: red;" class="fillText">
            <h2><i class="el-icon-circle-close"></i>问卷不存在或未开放</h2>
          </div>
        </div>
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
          <!--         右上方显示剩余时间-->
          <div class="leftTime-block" v-if="settings.endDate != null">
            <p>请注意点击提交，计时结束不会自动提交</p>
            <p class="date">{{ leftTime }}</p>
          </div>
          <project-form
            v-if="projectConfig.projectKey != ''"
            :project-config="projectConfig"
            @submit="submitForm"
          />
        </div>
      </div>
    </div>
    <div v-if="writeStatus == 2" class="title-icon-view">
      <div class="icon-view-success">
        <i class="el-icon-check all-icon" />
      </div>
      <p style="text-align: center;">
        <span>您已完成本次填写，感谢您的帮助与支持</span>
      </p>
      <el-button
        v-if="project.questionnaireType === 1"
        type="primary"
        @click="openPublicResultHandle"
      >
        查看数据
      </el-button>
      <el-button
        v-if="project.questionnaireType === 3"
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
      settings: {},
      projectConfig: {
        projectKey: "",
        preview: false,
        showBtns: true,
      },
      writeStatus: 1,
      leftTime: "", // 剩余时间
      endTime: "2021-8-29 12:45:00", // 截止时间，settings.endDate
      secretKey: "",
      onceFilled: false,
      userId: "",
    };
  },

  async created() {
    /** 规范时间格式 */
    Date.prototype.Format = function(fmt) {
      // author: meizz
      var o = {
        "M+": this.getMonth() + 1, // 月份
        "d+": this.getDate(), // 日
        "h+": this.getHours(), // 小时
        "m+": this.getMinutes(), // 分
        "s+": this.getSeconds(), // 秒
        "q+": Math.floor((this.getMonth() + 3) / 3), // 季度
        S: this.getMilliseconds(), // 毫秒
      };
      if (/(y+)/.test(fmt))
        fmt = fmt.replace(
          RegExp.$1,
          (this.getFullYear() + "").substr(4 - RegExp.$1.length)
        );
      for (var k in o)
        if (new RegExp("(" + k + ")").test(fmt))
          fmt = fmt.replace(
            RegExp.$1,
            RegExp.$1.length == 1
              ? o[k]
              : ("00" + o[k]).substr(("" + o[k]).length)
          );
      return fmt;
    };
    this.turnKeyAndQuery();
  },
  mounted() {
    console.log(this.$store.state.isLogin);
    this.$axios.get("/api/my_info").then((response) => {
      console.log(response.data);
    });
  },
  methods: {
    turnKeyAndQuery() {
      this.secretkey = this.$route.query.key;
      this.$axios
        .post(`/api/decode`, { secretKey: this.$route.query.key })
        .then((res) => {
          this.secretkey = this.$route.query.key;
          if (res.data.status == 0) {
            this.projectConfig.projectKey = res.data.data.qid;
          }
          this.queryProjectSetting();
        });
    },
    queryProjectSetting() {
      console.log("queryProjectSetting");
      console.log(this.projectConfig);
      if (this.projectConfig.projectKey) {
        this.$axios
          .post(`/api/questionnaire_info`, {
            qid: this.projectConfig.projectKey,
          })
          .then((res) => {
            console.log("questionnaire info");
            console.log(res);
            this.project = res.data.data.Questionnaire;
            this.settings = res.data.data.Settings;
            this.writeStatus = this.project.status == 0 ? 0 : 1;
            // this.writeStatus = 1;
            console.log(this.projectConfig);
            //如果是投票问卷
            if (this.project.onlyOnce) {
              //未登录
              if (!this.$store.state.isLogin) {
                this.$store.commit("setUrl", this.$route.query.key);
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
                    //填写过
                    if (!response.data.data.answerSituation) {
                      this.onceFilled = true;
                    }
                  });
              }
            }
            this.countTime();
          });
      } else {
        console.log("here");
        this.writeStatus = 0;
      }
    },
    //投票
    openPublicResultHandle() {
      let projectKey = this.projectConfig.projectKey;
      this.$router.replace({
        path: "/voteView",
        query: { qid:projectKey },
      });
    },
    openExamResultHandle() {
      this.$router.replace({
        path: "/examResult",
        query: { qid: this.projectConfig.projectKey, aid: this.userId },
      });
    },
    submitForm(data) {
      console.log(data.formModel);
      console.log(data.labelFormModel);
      this.$axios
        .post("/api/fillQuestionnaire", {
          completeTime: new Date().Format("yyyy-MM-dd hh:mm:ss"),
          projectKey: this.projectConfig.projectKey,
          originalData: data.formModel,
          processData: JSON.stringify(data.labelFormModel),
        })
        .then((response) => {
          console.log("fill");
          console.log(response);
          if (this.project.questionnaireType == 3) {
            this.userId = response.data.data.userID;
          }

          this.writeStatus = 2;
          if (this.userProjectSetting.submitJumpUrl) {
            setTimeout(() => {
              window.location.replace(this.userProjectSetting.submitJumpUrl);
            }, 1000);
          }
        });
    },

    /** 计算剩余时间 */
    countTime() {
      console.log(this.settings);
      if (this.settings.endDate == null) {
        return;
      }
      var now = Date.parse(new Date()) / 1000; // 获取当前时间，单位为秒
      var end = Date.parse(new Date(this.settings.endDate)) / 1000; // 设置截止时间
      var left = end - now; // 时间差
      if (left >= 0) {
        var h = Math.floor(left / 60 / 60)
          .toString()
          .padStart(2, "0");
        var m = Math.floor((left / 60) % 60)
          .toString()
          .padStart(2, "0");
        var s = Math.floor(left % 60)
          .toString()
          .padStart(2, "0");
        this.leftTime = h + ":" + m + ":" + s;
        if (left === 30)
          this.$message({
            type: "warning",
            message: "考试即将结束，请尽快提交",
            duration: 6000,
          });
        if (left === 0) this.stopQuestionnaire();
        //console.log(left);
        setTimeout(this.countTime, 1000);
      } else {
        this.writeStatus = 0;
        this.$axios
          .post("/api/closeQuestionnaire", {
            qid: parseInt(this.projectConfig.projectKey),
          })
          .then((Response) => {
            console.log(Response);
            if (Response.data.status === 0) {
              console.log(Response.data);
            }
            this.status = 0;
          })
          .catch((failResponse) => {
            console.log(failResponse);
          });
        console.log(this.writeStatus);
      }
    },
    /** 回收问卷 */
    stopQuestionnaire() {
      console.log("stop");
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
  margin-bottom: 50px;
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

.leftTime-block {
  text-align: center;
  color: #408efc;
  background-color: #ffffff;
  position: fixed;
  width: 100px;
  margin-left: 82%;
  margin-top: 60px;
  border: #2c3e50 2px;
  border-radius: 10px;
}

.el-message--error {
  top: 100px !important;
}
.havingFilled {
  margin-top: 50px;
  margin-bottom: 50px;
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

.leftTime-block {
  text-align: center;
  color: #408efc;
  background-color: #ffffff;
  position: fixed;
  width: 100px;
  margin-left: 82%;
  margin-top: 60px;
  border: #2c3e50 2px;
  border-radius: 10px;
}

.el-message--error {
  top: 100px !important;
}
</style>
