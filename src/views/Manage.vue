<template>
  <div class="about">
    <el-container>
      <el-header class="header">
        <h2>问卷列表</h2>
        <el-row :gutter="20" style="display: inline">
          <el-col :span="4"><div class="grid-content bg-purple">
            <el-input style="display: inline"
              placeholder="请输入问卷名进行搜索..."
              suffix-icon="el-icon-search"
              v-model="searchText">
            </el-input>
          </div></el-col>
          <el-col :span="8"><div class="grid-content bg-purple">
            <el-dropdown style="padding: 9px 20px;color: #A9A9A9">
              <span class="el-dropdown-link">
                全部<i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item>全部</el-dropdown-item>
                <el-dropdown-item>已发布</el-dropdown-item>
                <el-dropdown-item>未发布</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div></el-col>
          <el-col :span="8"><div class="grid-content bg-purple">
            <el-button type="text" style="color: #A9A9A9">时间正序</el-button>
          </div></el-col>
        </el-row>
      </el-header>
      <el-main class="main">
        <h3>hello</h3>
      </el-main>
    </el-container>
  </div>
</template>

<script>
export default {
  name: 'Manage',
  data () {
    return {
      searchText: '',
    }
  }
};
</script>

<style scoped>
.header {
  background-color: #ffffff;
}

.header h2 {
  display: inline;
}

.header div {
  display: inline;
  float: right;
}

.main {
  background-color: #408efc;
}

.none {

}
</style>