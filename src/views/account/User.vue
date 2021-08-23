<template>
  <div class="user">
    <el-container class="container">
      <el-aside width="150px" class="leftMenu">
        <el-menu
          default-active="/editor"
          class="el-menu-vertical-demo"
          :collapse="isCollapse"
          @open="handleOpen"
          @close="handleClose"
        >
          <el-menu-item index="/editor" @click.native="createBlankTemplate">
            <i class="el-icon-edit"></i>
            <span slot="title">新建问卷</span>
          </el-menu-item>
          <el-menu-item index="/manage" @click.native="manageQuestionnaire">
            <i class="el-icon-menu"></i>
            <span slot="title">管理问卷</span>
          </el-menu-item>
          <el-menu-item index="/recycle" @click.native="recycle">
            <i class="el-icon-delete"></i>
            <span slot="title">回收站</span>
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
          console.log('create')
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
  },
};
</script>

<style scoped>
.user {

}

.container {
    padding: 60px 100px 80px;
    height: 100%;
}

.main {
  background-color: #E4E7ED;
  margin-left: 30px;
}

.none {

}
</style>