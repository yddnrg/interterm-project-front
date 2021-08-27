<template>
  <div class="preview-container">
    <div class="button-container">
      <el-button type="primary" icon="el-icon-back" @click="$router.back(-1)"
        >返回</el-button
      >
    </div>
    <el-scrollbar style="height: 77vh;overflow-x: hidden!important;">
      <project-form :project-config="projectConfig" />
    </el-scrollbar>
  </div>
</template>

<script>
import ProjectForm from "./ProjectForm";

export default {
  name: "PreView",
  components: {
    ProjectForm,
  },
  data() {
    return {
      projectKey: null,
      projectConfig: {
        projectKey: "",
        showBtns: true,
      },
    };
  },
  mounted() {
    this.projectKey = this.$route.query.key;
    this.$set(this.projectConfig, "projectKey", this.projectKey);
  },
};
</script>

<style lang="scss" scoped>
.preview-container {
  margin: 0;
  padding-top: 30px;
  background-color: #f7f7f7;
  .button-container {
    font-size: 22px;
    font-weight: 550;
    cursor: pointer;
    margin-left: 3%;
  }
}
</style>
