<template>
  <div class="nav">
    <el-skeleton style="width: 100%" :loading="loading" animated>
      <template slot="template">
        <div style="margin:50px">
          <el-skeleton :rows="10" />
        </div>
        <div style="margin-top:100px"></div>
      </template>
      <template style="width:60%">
        <div class="answerSheetCont">
          <div style="margin-top:50px"></div>
          <el-table class="answerTableProp" :data="answerSheet" border :default-sort="{ prop: 'time', order: 'ascending' }">
            <el-table-column align="center" type="index" fixed prop="id" label="序号" width="80">
              <!-- <template>
            <template slot-scope="scope">
              <span style="color:#408efc">{{ scope.$index + 1 }}</span>
            </template>
          </template> -->
            </el-table-column>
            <el-table-column align="center" sortable prop="time" label="时间" width="200"> </el-table-column>
            <el-table-column align="center" :formatter="typeFormatter" prop="name" label="作答者" width="120"> </el-table-column>
            <el-table-column align="center" prop="detailList" label="作答情况">
              <template slot-scope="scope">
                <div class="tableInTable">
                  <!-- <div>{{scope.row}}</div> -->
                  <el-table stripe="true" class="customer-no-border" :data="scope.row.detailList" style="width: 100%" max-height="200">
                    <el-table-column align="center" fixed type="index" prop="id" label="序号" width="50"> </el-table-column>
                    <el-table-column align="center" prop="topic" label="题目" width="150"> </el-table-column>
                    <el-table-column align="center" prop="text" label="答案文本"> </el-table-column>
                  </el-table>
                </div>
              </template>
            </el-table-column>
            <el-table-column align="center" fixed="right" label="查看问卷" width="80">
              <template slot-scope="scope">
                <el-button @click="toInfo(scope.row)" type="text">查看</el-button>
              </template>
            </el-table-column>
          </el-table>
          <div class="answerToExcel">
            <el-button v-if="isEmpty" type="success" disabled style="width:250px;height:40px" round>导出所有数据为EXCEL</el-button>
            <el-button v-else type="success" @click="exportExcel" style="width:250px;height:40px" round>导出所有数据为EXCEL</el-button>
          </div>
        </div>
        <div style="margin-top:100px"></div>
      </template>
    </el-skeleton>
  </div>
</template>

<script>
import XLSX, { WorkSheet } from "xlsx";
export default {
  created() {
    this.$axios
      .post("/api/questionnaire/answerlist", {
        questionnaireID: this.$route.query.qid,
      })
      .then((Response) => {
        if (Response.data.status != 0) {
          this.$message({
            message: Response.data.msg,
            type: "error",
          });
        } else {
          console.log("answerSheet");
          console.log(Response.data.data);
          this.answerSheet = Response.data.data.answerList;
          if (this.answerSheet.length === 0) {
            this.isEmpty = true;
          }
        }
        this.loading = false;
      });

    this.$axios
      .post("/api/questionnaire/trans_excel", {
        questionnaireID: this.$route.query.qid,
        // questionnaireID: 1,
      })
      .then((Response) => {
        if (Response.data.status != 0) {
          this.$message({
            message: Response.data.msg,
            type: "error",
          });
        } else {
          this.excelList = Response.data.data.excelList;
          console.log("excel");
          console.log(Response.data.data.excelList);
        }
      });
  },
  data() {
    return {
      answerSheet: [],
      excelList: [],
      isEmpty: false,
      loading: true,
      //同一个用户的
      detailList: [
        {
          questionID: 1,
          type: "单选",
          text: "gogogo",
        },
        {
          questionID: 2,
          type: "多选",
          text: "lalala",
        },
      ],
    };
  },
  methods: {
    toInfo(item) {
      let thisAid = item.userID;
      //   let thisAid = 114514;
      this.$router.push({
        path: "/result",
        query: {
          qid: this.$route.query.qid,
          aid: thisAid,
        },
      });
    },
    exportExcel() {
      console.log("exportExcel");
      let aoa = this.excelList;
      let workSheet = XLSX.utils.aoa_to_sheet(aoa);
      let workBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workBook, workSheet, "sheet1");
      console.log("out before");
      XLSX.writeFile(workBook, "统计结果.xlsx");
    },
    typeFormatter(row) {
      if (row.name === "anonymous") {
        return "匿名用户";
      }
    },
  },
};
</script>

<style scoped>
.nav {
  background-color: #ffffff;
  margin: 50px 200px 0;
  padding-bottom: 15px;
  height: 100%;
  border-radius: 10px;
}

.answerSheetCont {
  margin: 0 auto;
  padding: 50px;
}

.answerToExcel {
  text-align: center;
  margin-top: 80px;
}

.answerTableProp {
  width: 68vw;
  margin: 0 auto;
}
</style>

<style>
/*去掉表格单元格边框*/
.customer-no-border-table th {
  border: none;
}
.customer-no-border-table td,
.customer-no-border-table th.is-leaf {
  border: none;
}
/*表格最外边框*/
.customer-no-border-table .el-table--border,
.el-table--group {
  border: none;
}
/*头部边框*/
.customer-no-border-table thead tr th.is-leaf {
  border: 0px solid #ebeef5;
  border-right: none;
}
.customer-no-border-table thead tr th:nth-last-of-type(2) {
  border-right: 0px solid #ebeef5;
}
/*表格最外层边框-底部边框*/
.customer-no-border-table .el-table--border::after,
.customer-no-border-table .el-table--group::after {
  width: 0;
}
.customer-no-border-table::before {
  width: 0;
}
.customer-no-border-table .el-table__fixed-right::before,
.el-table__fixed::before {
  width: 0;
}
.customer-no-border-table .el-table__header tr th {
  background: #fff;
  color: #333333;
  padding: 3px;
  font-weight: 550;
  height: 36px;
  border: 0px;
  font-size: 15px;
}
/*去掉鼠标悬停背景颜色*/
.el-table tbody tr:hover > td {
  background-color: #ffffff !important;
}
</style>
