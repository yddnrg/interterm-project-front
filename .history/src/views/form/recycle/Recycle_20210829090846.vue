<template>
  <div class="about">
    <el-container>

      <el-header class="header">
          <h2>删除列表</h2>
          <el-row style="display: inline">
            <el-col :span="1"
              ><el-button
                icon="el-icon-search"
                type="primary"
                id="myBtn"
                @click="onSearch"
              ></el-button
            ></el-col>
            <el-col :span="11">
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
            <el-col :span="6"
              ><div class="grid-content bg-purple">
                <el-dropdown
                  style="padding: 9px 20px;color: #A9A9A9"
                  @command="changeSortType"
                >
                  <span class="el-dropdown-link">
                    {{ sortType }}<i class="el-icon-arrow-down el-icon--right"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item command="0">时间正序</el-dropdown-item>
                    <el-dropdown-item command="1">时间倒序</el-dropdown-item>
                    <el-dropdown-item command="2">答卷正序</el-dropdown-item>
                    <el-dropdown-item command="3">答卷倒序</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </div></el-col
            >
          </el-row>
        </el-header>

      <el-main class="main">
        <el-empty v-if="questionnaires.isEmpty"></el-empty>
        <div v-for="item in questionnaires" v-show="!item.showed&&((item.status===flag1)||(item.status!==flag2))" v-else>
          <div class="qMain">
            <div class="content">

              <div class="qHead">
                <el-row style="width: 100%;">
                  <el-col :span="10">{{item.title}}</el-col>
                  <el-col :span="3" style="float: right;font-size:80%"><span>{{ item.creationTime }}</span></el-col>
                  <el-col :span="2" style="float: right;font-size:80%">答卷：<span style="color: #408efc">{{item.recycled}}</span></el-col>
                  <el-col :span="2" style="float: right;font-size:80%">
                    <span v-if="item.status === 1" style="color:#409EFF">已发布</span>
                    <span v-else style="color: #A9A9A9">未发布</span>
                  </el-col>
                  <el-col :span="3" style="float: right;font-size:80%">ID:{{ item.questionnaireID }}</el-col>
                </el-row>
                <el-divider></el-divider>
              </div>

              <div>
                <el-row>
<!--                  <el-col style="float: left;padding-top: 7px" :span="6">-->
<!--                    <span style="font-size: 80%">删除时间：{{item.deleteTime}}</span>-->
<!--                  </el-col>-->
                  <el-col style="float: right;" :span="5">
                    <el-button type="text" icon="el-icon-refresh-right" @click="recoverQuestionnaire(item)">恢复问卷</el-button>
                    <el-button type="text" icon="el-icon-search" @click="deleteQuestionnaire(item)">彻底删除</el-button>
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
    name: 'Recycle',
    // mounted() {
    //   this.axios.get('/api/getQuestionnaireDeleted', ).then((response) => {
    //     console.log(response.data);
    //     this.questionnaires = response.data.data.user.questionnaireDeleted;
    //   });
    // },
    created() {
      console.log("get recycle info");
      this.$axios.get("/api/questionnaireListInBin").then((response) => {
        console.log(response.data);
        this.questionnaires = response.data.data.questionnaireList;
      });
      // this.changeReverseOrderByTime();
    },
    inject: ["reload"],
    data () {
      return {
        searchText: '',   // 搜索框内容
        screen: '全部',   // 筛选条件
        sortType: '时间倒序', // 排序方式
        reverseOrder: false,
        id: '',   // 用户ID
        questionnaires: [],
        flag1: 0,
        flag2: 0,
      }
    },
    methods: {
      changeScreen(i) {
        switch (i) {
          case "0": this.screen = "全部"; this.flag1 = 0; this.flag2 = 0; break;
          case "1": this.screen = "已发布"; this.flag1 = 1; this.flag2 = 0; break;
          default: this.screen = "未发布"; this.flag1 = 0; this.flag2 = 1; break;
        }
      },

      /** 更改排序方式 */
      changeSortType(i) {
        switch (i) {
          case "0": this.sortType = "时间正序"; this.changePositiveOrderByTime(); break;
          case "1": this.sortType = "时间倒序"; this.changeReverseOrderByTime(); break;
          case "2": this.sortType = "答卷正序"; this.changePositiveOrderByNum(); break;
          case "3": this.sortType = "答卷倒序"; this.changeReverseOrderByNum(); break;
        }
      },
      changePositiveOrderByTime() {
        this.questionnaires.sort(function(a, b) {
          return a.creationTime < b.creationTime ? -1 : 1;
        });
      },
      changeReverseOrderByTime() {
        this.questionnaires.sort(function(a, b) {
          return a.creationTime < b.creationTime ? 1 : -1;
        });
      },
      changePositiveOrderByNum() {
        this.questionnaires.sort(function(a, b) {
          return a.recycled < b.recycled ? 1 : -1;
        });
      },
      changeReverseOrderByNum() {
        this.questionnaires.sort(function(a, b) {
          return a.recycled < b.recycled ? -1 : 1;
        });
      },

      onSearch () {
        for (let item of this.questionnaires) {
          if (item.title.indexOf(this.searchText) !== -1) item.isShowed = true;
          else item.isShowed = false;
        }
      },

      /** 恢复问卷 */
      recoverQuestionnaire(item) {
        console.log(item.questionnaireID);
        this.$axios.post("/api/recoverQuestionnaire", {
          qid: item.questionnaireID,
        }).then((response) => {
          console.log(response.data.status);
          this.$message({
            type: "success",
            message: "恢复成功!",
          });
          this.reload();
        });
      },
      /** 彻底删除问卷 */
      deleteQuestionnaire(item) {
      this.$confirm("是否彻底删除该问卷?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          console.log(item.questionnaireID);
          this.$axios
            .post("/api/deleteQuestionnaire", {
              qid: item.questionnaireID,
            })
            .then((response) => {
              console.log(response.data.status);
              this.questionnaires.pop(item);
              this.$message({
                type: "success",
                message: "删除成功!",
              });
              this.reload();
            });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消",
          });
        });
    },
    }
  }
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
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  border-radius: 6px;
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
  background-color: #FAF0E6;
}


.none {

}
</style>