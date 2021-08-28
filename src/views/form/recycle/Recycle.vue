<template>
  <div class="about">
    <el-container>
      <el-header class="header">
        <h2>删除列表</h2>
        <el-row style="display: inline">
          <el-col :span="3"
            ><el-button
              icon="el-icon-search"
              type="primary"
              id="myBtn"
              @click="onSearch"
            ></el-button
          ></el-col>
          <el-col :span="14">
            <el-input
              id="myInput"
              placeholder="请输入问卷名进行搜索..."
              v-model="searchText"
            >
            </el-input>
          </el-col>
          <el-col :span="6"
            ><div class="grid-content bg-purple">
              <el-dropdown
                style="padding: 9px 20px;color: #A9A9A9"
                @command="changeScreen"
              >
                <span class="el-dropdown-link">
                  {{ screen }}<i class="el-icon-arrow-down el-icon--right"></i>
                </span>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item command="0">全部</el-dropdown-item>
                  <el-dropdown-item command="1">已发布</el-dropdown-item>
                  <el-dropdown-item command="2">未发布</el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </div></el-col
          >
          <el-col :span="0"
            ><div class="grid-content bg-purple">
              <el-button
                type="text"
                style="color: #A9A9A9"
                v-if="reverseOrder"
                @click="changePositiveOrder"
              >
                时间倒序 <i class="el-icon-caret-bottom el-icon--right"></i>
              </el-button>
              <el-button
                type="text"
                style="color: #A9A9A9"
                v-else
                @click="changeReverseOrder"
              >
                时间正序 <i class="el-icon-caret-top el-icon--right"></i>
              </el-button></div
          ></el-col>
        </el-row>
      </el-header>

      <el-main class="main">
        <el-empty v-if="false"></el-empty>
        <div v-for="item in questionnaires" v-show="!item.showed" v-else>
          <div class="qMain">
            <div class="content">
              <div class="qHead">
                <el-row style="width: 100%;">
                  <el-col :span="10">{{ item.title }}</el-col>
                  <el-col :span="3" style="float: right;font-size:80%"
                    ><span>{{ item.creationTime }}</span></el-col
                  >
                  <el-col :span="2" style="float: right;font-size:80%"
                    >答卷：<span style="color: #408efc">{{
                      item.recycled
                    }}</span></el-col
                  >
                  <el-col :span="2" style="float: right;font-size:80%">
                    <span v-if="item.status == 1" style="color:#409EFF"
                      >已发布</span
                    >
                    <span v-else style="color: #A9A9A9">未发布</span>
                  </el-col>
                  <el-col :span="3" style="float: right;font-size:80%"
                    >ID:{{ item.questionnaireID }}</el-col
                  >
                </el-row>
                <el-divider></el-divider>
              </div>

              <div>
                <el-row>
                  <el-col style="float: left;padding-top: 7px" :span="6">
                    <span style="font-size: 80%"
                      >删除时间：{{ item.deleteTime }}</span
                    >
                  </el-col>
                  <el-col style="float: right;" :span="5">
                    <el-button
                      type="text"
                      icon="el-icon-refresh-right"
                      @click="outOfBin(item)"
                      >恢复问卷</el-button
                    >
                    <el-button
                      type="text"
                      icon="el-icon-search"
                      @click="checkQuestionnaire(item)"
                      >查看问卷</el-button
                    >
                  </el-col>
                </el-row>
              </div>
            </div>
          </div>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script>
export default {
  name: "Recycle",
  mounted() {
    this.$axios.get("/api/questionnaireListInBin").then((response) => {
      console.log(response.data);
      this.questionnaires = response.data.data.questionnaireList;
    });
  },
  data() {
    return {
      searchText: "", // 搜索框内容
      screen: "全部", // 筛选条件
      reverseOrder: false,
      id: "", // 用户ID
      questionnaires: [],
    };
  },
  methods: {
    changeScreen(i) {
      switch (i) {
        case "0":
          this.screen = "全部";
          this.sortAll();
          break;
        case "1":
          this.screen = "已发布";
          this.sortIsIssued();
          break;
        default:
          this.screen = "未发布";
          this.sortUnIssued();
          break;
      }
    },
    sortAll() {
      for (let item of this.questionnaires) {
        item.showed = false;
      }
    },
    sortIsIssued() {
      for (let item of this.questionnaires) {
        item.showed = item.status == 1;
      }
    },
    sortUnIssued() {
      for (let item of this.questionnaires) {
        item.showed = item.status != 1;
      }
    },
    changePositiveOrder() {
      this.reverseOrder = false;
      this.questionnaires = this.questionnaires.reverse();
    },
    changeReverseOrder() {
      this.reverseOrder = true;
      this.questionnaires = this.questionnaires.reverse();
    },

    onSearch() {
      for (let item of this.questionnaires) {
        if (item.title.indexOf(this.searchText) !== -1) item.showed = false;
        else item.showed = true;
      }
    },
    outOfBin() {},
    checkQuestionnaire() {},
  },
};
</script>

<style scoped>
.header {
}

.header h2 {
  display: inline;
}

.header div {
  display: inline;
  float: right;
}

.main {
}

.qMain {
  background-color: #ffffff;
  border: 1px solid #d8d8d8;
  border-radius: 5px;
  height: 110px;
  margin-bottom: 20px;
}

.content {
  padding: 15px 18px 0;
}

.qHead {
  height: 50px;
  width: 98%;
}

.qHead >>> .el-divider {
  margin: 14px 0 0;
  background-color: #faf0e6;
}

.none {
}
</style>
