<template>
  <div>
    <div class="nav">
      <div class="navIcon">
        <i class="el-icon-document-checked"></i>
        <span style="margin-left:10px">问卷星球</span>
      </div>
      <el-menu :default-active="this.$route.path" id="navElMenu" class="el-menu-demo" mode="horizontal" active-text-color="#5698c3" router>
        <el-menu-item class="navMenuItem" index="/"><i class="el-icon-house"></i>首页</el-menu-item>
        <el-menu-item class="navMenuItem" index="/newQuestionnire"><i class="el-icon-document-add"></i>新建问卷</el-menu-item>
        <el-menu-item class="navMenuItem" index="/manageQuestionnire"><i class="el-icon-document"></i>管理问卷</el-menu-item>
        <el-submenu class="navMenuItem" index="--" v-if="$store.state.isLogin">
          <template slot="title"><i class="el-icon-user"></i>个人中心</template>
          <el-menu-item index="/user/home">个人主页</el-menu-item>
          <el-menu-item index="/user/modify">修改信息</el-menu-item>
          <el-menu-item index="" @click="logout">退出系统</el-menu-item>
        </el-submenu>
        <el-submenu class="navMenuItem" index="--" v-else>
          <template slot="title"><i class="el-icon-user"></i>尚未登录</template>
          <el-menu-item index="/register">注册</el-menu-item>
          <el-menu-item index="/login">登录</el-menu-item>
        </el-submenu>
      </el-menu>
    </div>
  </div>
</template>

<script>
export default {
//   name: Nav,
};
</script>

<style lang="scss">
.nav {
  height: 60px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  /* box-shadow: 0 5px 10px -5px rgba(0, 0, 0, 0.12); */
  align-items: center;
  background-color: white;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}
.navIcon {
  width: 300px;
  padding-left: 30px;
  font-size: 25px;
  color: black;
}
#navElMenu {
  background-color: rgba(0, 0, 0, 0);
  border-bottom: 0px;
  border-width: 10px;
}
.el-menu-item:hover {
  background-color: #5698c3 !important;
  color: white !important;
  i {
    color: white;
  }
}
</style>
