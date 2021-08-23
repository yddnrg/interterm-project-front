<template>
  <div class="user">
    <el-container>
      <el-aside width="150px" class="leftMenu">
        <el-menu
          default-active="/info"
          class="el-menu-vertical-demo"
          :collapse="isCollapse"
          @open="handleOpen"
          @close="handleClose"
          router
        >
          <el-menu-item index="/editor">
            <i class="el-icon-edit"></i>
            <span slot="title">新建问卷</span>
          </el-menu-item>
          <el-menu-item index="/manage">
            <i class="el-icon-menu"></i>
            <span slot="title">管理问卷</span>
          </el-menu-item>
          <el-menu-item index="/recycle">
            <i class="el-icon-delete"></i>
            <span slot="title">回收站</span>
          </el-menu-item>
          <el-menu-item index="/userinfo">
            <i class="el-icon-setting"></i>
            <span slot="title">管理个人信息</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-main class="rightContect">
        <router-view></router-view>
      </el-main>
    </el-container>
    <el-button @click="createBlankTemplate">新建</el-button>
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
    goTo(path) {
      this.$router.replace(path);
    },
    createBlankTemplate() {
      this.$axios
        .post("/api/createQuestionnaire", {
          questionnaireType: 0,
          description: formConf.description,
          title: formConf.title,
        })
        .then((res) => {
          console.log(res.data.data.Questionnaire);
          this.$router.push({
            path: "/editor",
            query: { key: res.data.data.Questionnaire.questionnaireID },
          });
        });
    },
  },
};
</script>
