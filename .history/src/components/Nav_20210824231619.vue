<template>
  <div>
    <div class="nav">
      <div class="navIcon">
        <i class="el-icon-document-checked" style="font-weight: bolder;"></i>
        <span style="margin-left:10px">问卷星球</span>
      </div>
      <el-menu :default-active="this.$route.path" id="navElMenu" class="el-menu-demo" mode="horizontal" active-text-color="#5698c3" router>
        <el-menu-item class="navMenuItem" index="/"><i class="el-icon-house"></i>首页</el-menu-item>
        <el-menu-item class="navMenuItem" index="/userinfo" style="margin-right:30px" v-if="$store.state.isLogin"><i class="el-icon-user"></i>{{ userName }}</el-menu-item>
        <el-menu-item class="navMenuItem" index="/login" style="margin-right:30px" v-else><i class="el-icon-user"></i>尚未登录</el-menu-item>
      </el-menu>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      userName: "",
    };
  },
  mounted() {
    if (this.$store.state.isLogin) {
      this.userName = this.$store.state.userName;
    }
  },
  computed: {
    loginState() {
      return this.$store.state.isLogin;
    },
  },
  watch: {
    loginState(newC, oldC) {
      if (newC) {
        this.$axios.get("/api/my_info").then((response) => {
          console.log(response.data);
          this.$store.commit("nameChange", response.data.data.user.userName);
          this.userName = response.data.data.user.userName;
        });
      }
    },
  },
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
  color:#408efc
}
#navElMenu {
  background-color: rgba(0, 0, 0, 0);
  border-bottom: 0px;
  border-width: 10px;
}
.el-menu-item:hover {
  background-color: #408efc !important;
  color: white !important;
  i {
    color: white;
  }
}
</style>
