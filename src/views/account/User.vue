<template>
  <div class="user">
    <el-container class="container">
      <el-drawer
        title="请选择要创建的问卷类型"
        :visible.sync="drawer"
        direction="ltr"
      >
        <div class="questionnaireTypeButton">
          <el-button
            @click="createNormal"
            class="manageNewButton"
            type="info"
            plain
            >普通问卷</el-button
          >
        </div>
        <div class="questionnaireTypeButton">
          <el-button
            @click="createVote"
            class="manageNewButton"
            type="info"
            plain
            >投票问卷</el-button
          >
        </div>
        <div class="questionnaireTypeButton">
          <el-button
            @click="createApply"
            class="manageNewButton"
            type="info"
            plain
            >报名问卷</el-button
          >
        </div>
        <div class="questionnaireTypeButton">
          <el-button
            @click="createTest"
            class="manageNewButton"
            type="info"
            plain
            >考试问卷</el-button
          >
        </div>
        <div class="questionnaireTypeButton">
          <el-button
            @click="createPunch"
            class="manageNewButton"
            type="info"
            plain
            >疫情打卡问卷</el-button
          >
        </div>
      </el-drawer>
      <el-aside width="220px" class="leftMenu">
        <div>
          <el-button class="newBlank" @click="beginDrawer" type="primary"
            ><i class="el-icon-plus"></i> 新建问卷</el-button
          >
        </div>
        <el-menu
          class="userMenu"
          :default-active="this.$route.path"
          @open="handleOpen"
          @close="handleClose"
        >
          <el-menu-item index="/manage" @click.native="manageQuestionnaire">
            <i style="margin-right:0" class="el-icon-menu"></i>管理问卷
          </el-menu-item>
          <el-menu-item index="/recycle" @click.native="recycle">
            <i style="margin-right:0" class="el-icon-delete"></i>
            <span slot="title">回收站</span>
          </el-menu-item>
          <el-menu-item index="/userInfo" @click.native="userInfo">
            <i style="margin-right:0" class="el-icon-message"></i>
            <span slot="title">个人信息</span>
          </el-menu-item>
          <el-menu-item index="--" @click="logout">
            <i style="margin-right:0" class="el-icon-remove-outline"></i>
            <span slot="title">退出登录</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-main class="main">
        <router-view></router-view>
      </el-main>
    </el-container>
  </div>
</template>

<script>
import { formConf } from "@/components/generator/config";
export default {
  data() {
    return {
      drawer: false,
    };
  },
  methods: {
    handleOpen(key, keyPath) {
      console.log(key, keyPath);
    },
    handleClose(key, keyPath) {
      console.log(key, keyPath);
    },
    createBlankTemplate() {
      this.$axios
        .post("/api/createQuestionnaire", {
          questionnaireType: 0,
          description: formConf.description,
          title: formConf.title,
        })
        .then((res) => {
          console.log("create");
          console.log(typeof res.data.data.Questionnaire.questionnaireID);
          this.$router.push({
            path: "/editor",
            query: { key: res.data.data.Questionnaire.questionnaireID },
          });
        });
    },
    beginDrawer() {
      console.log("drawer");
      this.drawer = true;
    },
    recycle() {
      this.$router.push({
        path: "/recycle",
      });
    },
    manageQuestionnaire() {
      this.$router.push({
        path: "/manage",
      });
    },
    userInfo() {
      this.$router.push({
        path: "/userInfo",
      });
    },
    logout() {
      this.$axios.get("/api/logout").then((response) => {
        console.log(response)
        this.$message.success("退出登录");
        this.$store.commit("logout");
        this.$router.push({
          path: "/",
        });
      });
    },
    createNormal() {
      this.$axios
        .post("/api/createQuestionnaire", {
          questionnaireType: 0,
          description: formConf.description,
          title: formConf.title,
        })
        .then((res) => {
          console.log("create");
          console.log(typeof res.data.data.Questionnaire.questionnaireID);
          this.$router.push({
            path: "/editor",
            query: {
              key: res.data.data.Questionnaire.questionnaireID,
              type: 0,
            },
          });
        });
    },
    createVote() {
      this.$axios
        .post("/api/createQuestionnaire", {
          questionnaireType: 1,
          description: formConf.description,
          title: formConf.title,
        })
        .then((res) => {
          console.log("create");
          console.log(typeof res.data.data.Questionnaire.questionnaireID);
          this.$router.push({
            path: "/editor",
            query: {
              key: res.data.data.Questionnaire.questionnaireID,
              type: 1,
            },
          });
        });
    },
    createApply() {
      this.$axios
        .post("/api/createQuestionnaire", {
          questionnaireType: 2,
          description: formConf.description,
          title: formConf.title,
        })
        .then((res) => {
          console.log("create");
          console.log(typeof res.data.data.Questionnaire.questionnaireID);
          this.$router.push({
            path: "/editor",
            query: {
              key: res.data.data.Questionnaire.questionnaireID,
              type: 2,
            },
          });
        });
    },
    createTest() {
      this.$axios
        .post("/api/createQuestionnaire", {
          questionnaireType: 3,
          description: formConf.description,
          title: formConf.title,
        })
        .then((res) => {
          console.log("create");
          console.log(typeof res.data.data.Questionnaire.questionnaireID);
          this.$router.push({
            path: "/editor",
            query: {
              key: res.data.data.Questionnaire.questionnaireID,
              type: 3,
            },
          });
        });
    },
    createPunch() {
      this.$axios
        .post("/api/createQuestionnaire", {
          questionnaireType: 4,
          description: formConf.description,
          title: formConf.title,
        })
        .then((res) => {
          console.log("create");
          console.log(typeof res.data.data.Questionnaire.questionnaireID);
          this.$router.push({
            path: "/editor",
            query: {
              key: res.data.data.Questionnaire.questionnaireID,
              type: 4,
            },
          });
        });
    },
  },
};
</script>

<style scoped>
.user {
  min-height: 676px;
}

.container {
  padding: 40px 50px 60px;
  height: 100%;
}

.main {
  margin-left: 30px;
}

.newBlank {
  width: 220px;
  height: 60px;
  border-radius: 15px;
  text-align: center;
}

.leftMenu {
  margin-top: 20px;
}

.userMenu {
  border-right: 0;
  border-radius: 8px;
  margin-top: 20px;
  text-align: center;
}

.questionnaireTypeButton {
  margin: 40px 80px 40px 100px;
  height: 50px;
}

.manageNewButton {
  width: 80%;
  height: 50px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: bold;
}
</style>
