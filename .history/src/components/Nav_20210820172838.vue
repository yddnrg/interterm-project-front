<template>
  <div>
    <div class="nav">
      <div class="navIcon">
        <i class="el-icon-document-checked"></i>
        <span style="margin-left:10px">问卷星球</span>
      </div>
      <el-menu :default-active="this.$route.path" id="navElMenu" class="el-menu-demo" mode="horizontal" active-text-color="#5698c3" router>
        <el-menu-item index="/"><i class="el-icon-goods"></i>首页</el-menu-item>
        <el-menu-item index="/message"><i class="el-icon-more-outline"></i>消息</el-menu-item>
        <el-menu-item index="/order"><i class="el-icon-shopping-cart-2"></i>订单</el-menu-item>
        <el-submenu index="--" v-if="$store.state.isLogin">
          <template slot="title"><i class="el-icon-user"></i>个人中心</template>
          <el-menu-item index="/user/home">个人主页</el-menu-item>
          <el-menu-item index="/user/modify">修改信息</el-menu-item>
          <el-menu-item index="/user/admin/users" v-if="$store.state.isAdmin">管理用户</el-menu-item>
          <el-menu-item index="/user/admin/books" v-if="$store.state.isAdmin">管理图书</el-menu-item>
          <el-menu-item index="" @click="logout">退出系统</el-menu-item>
        </el-submenu>
        <el-submenu index="--" v-else>
          <template slot="title"><i class="el-icon-user"></i>尚未登陆</template>
          <el-menu-item index="/register">注册</el-menu-item>
          <el-menu-item index="/login">登录</el-menu-item>
        </el-submenu>
      </el-menu>
    </div>
  </div>
</template>

<script>
export default {};
</script>

<style>
.nav {
  height: 60px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  /* box-shadow: 0 5px 10px -5px rgba(0, 0, 0, 0.12); */
  align-items: center;
  background-color: lightgray;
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
  color: white;
  border-bottom: 0px;
  font-size: 50px;
}
</style>
