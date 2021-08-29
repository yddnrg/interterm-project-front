<template>
  <div class="about">
      <el-container>
        <el-header class="header">
          <h2>问卷列表</h2>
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
            </el-input>
          </el-col>
          <el-col :span="5"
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
                  {{ sortType
                  }}<i class="el-icon-arrow-down el-icon--right"></i>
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
          <div v-for="item in questionnaires" v-show="item.showed&&((item.status===flag1)||(item.status!==flag2))">
            <div class="qMain">
              <div class="content">
                <div class="qHead">
                  <el-row style="width: 100%;">
                    <el-col :span="10">{{ item.title }}</el-col>
                    <el-col :span="3" style="float: right;font-size:80%"
                      ><span>{{ item.creationTime }}</span></el-col
                    >
                    <el-col :span="2" style="float: right;font-size:80%"
                      >答卷：<span style="color: #408efc">{{ item.recycled }}</span></el-col
                    >
                    <span v-else style="color: #A9A9A9">未发布</span>
                  </el-col>
                  <el-col :span="3" style="float: right;font-size:80%"
                    >ID:{{ item.questionnaireID }}</el-col
                  >
                </el-row>
                <el-divider></el-divider>
              </div>

              <div class="function">
                <el-row>
                  <el-col :span="14">
                    <el-button
                      type="text"
                      icon="el-icon-edit"
                      @click="toEdit(item)"
                      >编辑问卷</el-button
                    >
                    <el-button
                      type="text"
                      icon="el-icon-s-promotion"
                      @click="toSend(item)"
                      >发送问卷</el-button
                    >
                    <el-button
                      type="text"
                      icon="el-icon-s-data"
                      @click="toAnalysis(item)"
                      >数据分析</el-button
                    >
                    <el-button
                      type="text"
                      icon="el-icon-s-order"
                      @click="toSheet(item)"
                      >答卷查看&下载</el-button
                    >
                  </el-col>
                  <el-col style="float: right" :span="5">
                    <el-button
                      type="text"
                      icon="el-icon-video-pause"
                      style="color: #2c3e50"
                      v-if="item.status == 1"
                      @click="stopIssue(item)"
                      >停止</el-button
                    >
                    <el-button
                      type="text"
                      icon="el-icon-video-play"
                      style="color: #2c3e50"
                      v-else
                      @click="issue(item)"
                      >发布</el-button
                    >
                    <el-button
                      type="text"
                      icon="el-icon-copy-document"
                      style="color: #2c3e50"
                      @click="questionnaireCopy(item)"
                      >复制</el-button
                    >
                    <el-button
                      type="text"
                      icon="el-icon-delete"
                      style="color: #2c3e50"
                      @click="questionnaireDelete(item)"
                      >删除</el-button
                    >
                    <!--                    <el-button type="text" icon="el-icon-folder" style="color: #2c3e50" @click="folder(item)">文件夹</el-button>-->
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
import { deepClone } from "../../../utils";

export default {
  name: "Manage",
  data() {
    return {
      searchText: "", // 搜索框内容
      screen: "全部", // 筛选条件
      flag1: 0,
      flag2: 0,
      sortType: '时间倒序', // 排序方式
      reverseOrder: false, // 是否为时间倒序，false表示时间正序
      questionnaires: [],
      //   [
      //     {
      //       questionnaireID: 3, // 问卷ID
      //       title: "关于生活费用的调查", // 问卷标题
      //       status: true, // 是否已发布
      //       recycled: 4, // 答卷数量
      //       creationTime: "2020-12-26 17:08", // 创建时间
      //       showed: true, // 是否显示，用于筛选，不需要后端传输，默认为true
      //     },

      //     {
      //       questionnaireID: 155523455,
      //       title: "关于课余生活的调查",
      //       status: false,
      //       recycled: 0,
      //       creationTime: "2021-8-15 3:25",
      //       showed: true,
      //     },
      //     {
      //       questionnaireID: 511242362,
      //       title: "关于全国中小学生课业繁重程度的调查",
      //       status: false,
      //       recycled: 0,
      //       creationTime: "2021-6-25 15:20",
      //       showed: true,
      //     },
      //     {
      //       questionnaireID: 155555235,
      //       title: "关于水果偏好的调查",
      //       status: true,
      //       recycled: 28,
      //       creationTime: "2021-8-18 5:35",
      //       showed: true,
      //     },
      //   ],
    };
  },
  created() {
    console.log("get manage info");
    this.$axios.get("/api/sortQuestionnaireByCreationTime").then((response) => {
      console.log(response.data);
      this.questionnaires = response.data.data.questionnaireList;
    });
    this.changeReverseOrderByTime();
  },
  inject: ["reload"],

  methods: {
    /** 筛选是否发布 */
    changeScreen(i) {
      switch (i) {
        case "0": this.screen = "全部"; this.flag1 = 0; this.flag2 = 0; break;
        case "1": this.screen = "已发布"; this.flag1 = 1; this.flag2 = 0; break;
        default: this.screen = "未发布"; this.flag1 = 0; this.flag2 = 1; break;
      }
    },
    // sortAll() {
    //   for (let item of this.questionnaires) {
    //     item.showed = true;
    //   }
    // },
    // sortIsIssued() {
    //   for (let item of this.questionnaires) {
    //     item.showed = item.status == 1;
    //   }
    // },
    // sortUnIssued() {
    //   for (let item of this.questionnaires) {
    //     item.showed = !(item.status == 1);
    //   }
    // },

    /** 更改排序方式 */
    changeSortType(i) {
      switch (i) {
        case "0":
          this.sortType = "时间正序";
          this.changePositiveOrderByTime();
          break;
        case "1":
          this.sortType = "时间倒序";
          this.changeReverseOrderByTime();
          break;
        case "2":
          this.sortType = "答卷正序";
          this.changePositiveOrderByNum();
          break;
        case "3":
          this.sortType = "答卷倒序";
          this.changeReverseOrderByNum();
          break;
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

    /** 关键词搜索问卷标题 */
    onSearch() {
      for (let item of this.questionnaires) {
        if (item.title.indexOf(this.searchText) !== -1) item.showed = true;
        else item.showed = false;
      }
    },

    /** 跳转到编辑、发送、分析页面 */
    toEdit(item) {
      var param = item.questionnaireID;
      var myurl = "/editor" + "?" + "key=" + param;
      this.$router.push(myurl);
    },
    toSend(item) {
      var param = item.questionnaireID;
      var myurl = "/send" + "?" + "qid=" + param;
      this.$router.push(myurl);
    },
    toAnalysis(item) {
      var param = item.questionnaireID;
      var myurl = "/resultAnalysis" + "?" + "qid=" + param;
      this.$router.push(myurl);
    },
    toSheet(item) {
      var param = item.questionnaireID;
      var myurl = "/answerSheet" + "?" + "qid=" + param;
      this.$router.push(myurl);
    },

    /** 问卷发布/停止/复制/删除功能 */
    stopIssue(item) {
      item.status = 2;
      this.$axios
        .post("/api/closeQuestionnaire", {
          qid: item.questionnaireID,
        })
        .then((response) => {
          console.log("stop issue");
          this.$message({
            message: "问卷已停止",
            type: "success",
          });
        })
        .catch((error) => {
          console.log(error.data);
        });
    },
    issue(item) {
      item.status = 1;
      this.$axios
        .post("/api/startQuestionnaire", {
          qid: item.questionnaireID,
        })
        .then((response) => {
          console.log("issue");
          this.$message({
            message: "问卷已发布",
            type: "success",
          });
        })
        .catch((error) => {
          console.log(error.data);
        });
    },
    questionnaireCopy(item) {
      const clone = deepClone(item);
      this.$axios
        .post("/api/copyQuestionnaire", {
          qid: item.questionnaireID,
        })
        .then((response) => {
          console.log(response.data);
          this.$message({
            type: "success",
            message: "复制成功!",
          });
          this.reload();
        });
    },
    questionnaireDelete(item) {
      this.$confirm("是否删除该问卷?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          console.log(item.questionnaireID);
          /** 该接口需要把给定ID的问卷从列表中删除，并添加进回收站的删除列表 */
          this.$axios
            .post("/api/deleteQuestionnaireToBin", {
              qid: item.questionnaireID,
            })
            .then((response) => {
              console.log(response.data);
              // this.questionnaires.pop(item);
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
            message: "已取消删除",
          });
        });
    },
    folder(item) {},
  },

  mounted() {
    /** 监听键盘回车 */
    var input = document.getElementById("myInput");
    input.addEventListener("keyup", function(event) {
      event.preventDefault();
      if (event.keyCode == 13) {
        document.getElementById("myBtn").click();
      }
    });

    /** 规范时间格式 */
    Date.prototype.Format = function(fmt) {
      // author: meizz
      var o = {
        "M+": this.getMonth() + 1, // 月份
        "d+": this.getDate(), // 日
        "h+": this.getHours(), // 小时
        "m+": this.getMinutes(), // 分
        "s+": this.getSeconds(), // 秒
        "q+": Math.floor((this.getMonth() + 3) / 3), // 季度
        S: this.getMilliseconds(), // 毫秒
      };
      if (/(y+)/.test(fmt))
        fmt = fmt.replace(
          RegExp.$1,
          (this.getFullYear() + "").substr(4 - RegExp.$1.length)
        );
      for (var k in o)
        if (new RegExp("(" + k + ")").test(fmt))
          fmt = fmt.replace(
            RegExp.$1,
            RegExp.$1.length == 1
              ? o[k]
              : ("00" + o[k]).substr(("" + o[k]).length)
          );
      return fmt;
    };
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
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  border-radius: 6px;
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
