<template>
  <div class="user">
    <el-container class="container">
      <el-aside width="220px" class="leftMenu">
          <div>
              <el-button @click.native="createBlankTemplate" type="primary" ><i class="el-icon-edit"></i>新建问卷</el-button>
          </div>
        <el-menu class="userMenu" default-active="/manage" @open="handleOpen" @close="handleClose">
          <!-- <el-menu-item index="/editor" @click.native="createBlankTemplate">
            <i class="el-icon-edit"></i>
            <span slot="title">新建问卷</span>
          </el-menu-item> -->
          <el-menu-item index="/manage" @click.native="manageQuestionnaire">
            <i class="el-icon-menu"></i>
            <span slot="title">管理问卷</span>
          </el-menu-item>
          <el-menu-item index="/recycle" @click.native="recycle">
            <i class="el-icon-delete"></i>
            <span slot="title">回收站</span>
          </el-menu-item>
          <el-menu-item index="/userInfo" @click.native="userInfo">
            <i class="el-icon-message"></i>
            <span slot="title">个人信息</span>
          </el-menu-item>
          <el-menu-item index="--" @click="logout">
            <i class="el-icon-remove-outline"></i>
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
          console.log(res.data.data.Questionnaire);
          this.$router.push({
            path: "/editor",
            query: { key: res.data.data.Questionnaire.questionnaireID },
          });
        });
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
      this.$message.success("退出登录");
      this.$store.commit("logout");
      this.$router.push({
        path: "/",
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

.none {
}

.leftMenu {
  margin-top: 20px;
}

.userMenu {
  border-right: 0;
  border-radius: 8px;
  margin-top: 40px;
}
</style>
