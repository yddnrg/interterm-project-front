<template>
  <div class="user">
    <el-container class="container">
      <el-aside width="150px" class="leftMenu">
        <el-menu
          default-active="/info"
          class="el-menu-vertical-demo"
          :collapse="isCollapse"
          @open="handleOpen"
          @close="handleClose"
          router
        >
          <el-menu-item index="/new">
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
            <span slot="title">个人信息</span>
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