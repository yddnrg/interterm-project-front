<template>
  <div class="nav">
    <el-skeleton style="width: 100%" :loading="loading" animated>
      <template slot="template">
        <div style="margin:50px">
          <el-skeleton :rows="10" />
        </div>
      </template>
      <template style="width:100%">
        <div v-if="hasFilled" style="width: 100%;border-radius:10px">
          <div class="head">
            <h1>{{ questionnaire.title }}-数据统计</h1>
          </div>
          <div class="headNum">
            <span>问卷作答人数: </span>
            <span style="color: #409eff;"> {{ questionnaire.number }}</span>
          </div>
          <div v-for="item in questionnaire.questions" class="main">
            <div>
              <el-divider></el-divider>
              <div class="qHead">
                <div v-if="item.must" style="display: inline">
                  <span style="color: red;">*</span>
                </div>
                <h4>第{{ item.id }}题：</h4>
                {{ item.topic }} [{{ item.type }}题]
                <br />
              </div>
              <div class="content">
                <div
                  v-if="
                    item.type === '单行文本' ||
                      item.type === '多行文本' ||
                      item.type === '定位' ||
                      item.type === '评分'
                  "
                >
                  <h5 style="display: inline;padding-right: 60px">
                    本题有效填写人数: {{ item.answerNumber }}
                  </h5>
                  <el-button
                    type="primary"
                    plain
                    size="small"
                    style="margin-top: 20px"
                    @click="item.popup = true"
                    >详细情况</el-button
                  >

                  <el-dialog
                    destroy-on-close="true"
                    :visible.sync="item.popup"
                    width="70%"
                  >
                    <div>
                      <div style="padding-bottom: 20px">
                        <h4 style="display: inline;">第{{ item.id }}题：</h4>
                        {{ item.topic }} [{{ item.type }}题]<br />
                      </div>
                      <el-table :data="item.detailList" border>
                        <el-table-column
                          type="index"
                          :index="indexMethod"
                          label="序号"
                          width="60"
                        ></el-table-column>
                        <el-table-column
                          property="answerTime"
                          label="提交问卷时间"
                          width="190"
                        ></el-table-column>
                        <el-table-column
                          property="text"
                          label="答案文本"
                          width="600"
                        ></el-table-column>
                        <el-table-column
                          fixed="right"
                          label="查看答卷"
                          width="120"
                        >
                          <template slot-scope="scope">
                            <!--                      <el-button type="text">查看答卷</el-button>-->
                            <router-link
                              class="router-link-active"
                              :to="{
                                path: '/result',
                                query: {
                                  qid: questionnaire.id,
                                  aid: scope.row.userID,
                                },
                              }"
                            >
                              查看答卷
                            </router-link>
                            <router-view />
                          </template>
                        </el-table-column>
                      </el-table>
                    </div>
                  </el-dialog>
                </div>
                <div v-else>
                  <div class="chart">
                    <chartTable
                      :chartInfo="item"
                      v-if="item.showType === 'table'"
                    ></chartTable>
                    <el-empty
                      v-else-if="item.data.length === 0"
                      style="height: 170px"
                      :image-size="90"
                    ></el-empty>
                    <chart :chartInfo="item" v-else></chart>
                  </div>
                  <div class="chart_type">
                    <el-button
                      plain
                      round
                      size="small"
                      style="width: 80px"
                      @click="item.showType = 'table'"
                      >表格</el-button
                    >
                    <el-button
                      plain
                      round
                      size="small"
                      style="width: 80px"
                      @click="item.showType = 'pie'"
                      >饼状图</el-button
                    >
                    <el-button
                      plain
                      round
                      size="small"
                      style="width: 80px"
                      @click="item.showType = 'loop'"
                      >圆环图</el-button
                    >
                    <el-button
                      plain
                      round
                      size="small"
                      style="width: 80px"
                      @click="item.showType = 'bar'"
                      >柱状图</el-button
                    >
                    <el-button
                      plain
                      round
                      size="small"
                      style="width: 80px"
                      @click="item.showType = 'line'"
                      >条形图</el-button
                    >
                    <el-button
                      type="primary"
                      plain
                      size="small"
                      @click="item.popup = true"
                      >详细情况</el-button
                    >

                    <el-dialog :visible.sync="item.popup" width="70%">
                      <div style="padding-bottom: 20px">
                        <h4 style="display: inline;">第{{ item.id }}题：</h4>
                        {{ item.topic }} [{{ item.type }}题]<br />
                      </div>
                      <el-table :data="item.detailList" border>
                        <el-table-column
                          type="index"
                          :index="indexMethod"
                          label="序号"
                          width="60"
                        ></el-table-column>
                        <el-table-column
                          property="answerTime"
                          label="提交问卷时间"
                          width="190"
                        ></el-table-column>
                        <el-table-column
                          property="text"
                          label="答案"
                          width="600"
                        ></el-table-column>
                        <el-table-column
                          fixed="right"
                          label="查看答卷"
                          width="120"
                        >
                          <template slot-scope="scope">
                            <!--                          <el-button type="text" >查看答卷</el-button>-->
                            <router-link
                              class="router-link-active"
                              :to="{
                                path: '/result',
                                query: {
                                  qid: questionnaire.id,
                                  aid: scope.$index + 1,
                                },
                              }"
                            >
                              查看答卷
                            </router-link>
                            <router-view />
                          </template>
                        </el-table-column>
                      </el-table>
                    </el-dialog>
                  </div>
                  <br /><br />
                </div>
              </div>
            </div>
          </div>
          <div style="margin-bottom:50px">
            <!-- <el-button type="primary" round @click="getPdf('test')">导出为pdf</el-button> -->
            <div class="resultExportButton">
              <div style="text-align:center">
                <el-button
                  type="primary"
                  style="width:180px;height:40px"
                  round
                  @click="dialogPdfVisible = true"
                  >导出为pdf</el-button
                >
              </div>
              <div style="text-align:center">
                <!-- <download-excel class="export-excel-wrapper" :data="jsonExcel.field44" :fields="jsonExcel.field43" header="问卷统计结果" name="问卷数据.xls">
              <el-button type="success" style="width:180px;height:40px" round>导出EXCEL</el-button>
            </download-excel> -->
                <el-button
                  type="success"
                  @click="exportExcel"
                  style="width:180px;height:40px"
                  round
                  >导出EXCEL</el-button
                >
              </div>
            </div>

            <!-- pdf 预览 -->
            <el-dialog
              title="pdf 导出预览"
              :visible.sync="dialogPdfVisible"
              width="75%"
              center
            >
              <div class="dialogPdf">
                <div class="pdfPreview" id="pdfDom">
                  <div class="head">
                    <h1>{{ questionnaire.title }}</h1>
                  </div>
                  <div v-for="item in questionnaire.questions" class="main">
                    <div>
                      <el-divider></el-divider>
                      <div class="qHead">
                        <div v-if="item.must" style="display: inline">
                          <span style="color: red;">*</span>
                        </div>
                        <h4>第{{ item.id }}题：</h4>
                        {{ item.topic }} [{{ item.type }}题]
                        <br />
                      </div>
                      <div class="content">
                        <div v-if="item.type === '填空'">
                          <h5 style="display: inline;padding-right: 60px">
                            本题有效填写人数: {{ item.answerNumber }}
                          </h5>
                        </div>
                        <div v-else>
                          <div class="chart">
                            <chartTable :chartInfo="item"></chartTable>
                          </div>
                          <br /><br />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div style="width:25%">
                  <div class="pdfPreButton">
                    <el-button
                      type="primary"
                      style="width:150px"
                      @click="getPdf('test', '#pdfDom')"
                      size="medium"
                      round
                      >确 定 导 出</el-button
                    >
                  </div>
                  <div class="pdfPreButton">
                    <el-button
                      style="width:150px"
                      @click="dialogPdfVisible = false"
                      size="medium"
                      round
                      >取 消</el-button
                    >
                  </div>
                </div>
              </div>
            </el-dialog>
          </div>
          <div style="margin-top:30px">
            <div class="resultWarn">
              <el-alert
                title="多选题比例计算方式：该选项人数/该题作答人数 * 100%"
                type="info"
                :closable="false"
                effect="dark"
                center
                show-icon
              ></el-alert>
            </div>
          </div>
        </div>
        <div v-else class="notFilled">
          <div style="color:red" class="fillIcon">
            <i class="el-icon-circle-close"></i>
          </div>
          <div class="fillTextMain">
            <div style="background-color: red;" class="fillText">
              <h2><i class="el-icon-circle-close"></i>问卷尚未有人填写</h2>
            </div>
          </div>
        </div>
      </template>
    </el-skeleton>
  </div>
</template>

<script>
import chart from "../../../components/result/chart.vue";
import chartTable from "../../../components/result/resultTable.vue";
import print from "vue-print-nb";
import XLSX, { WorkSheet } from "xlsx";
export default {
  name: "ResultAnalysis",
  components: { chart, chartTable },
  directives: { print },
  created() {
    console.log("result");
    console.log(this.$route.query.qid);
    this.$axios
      .post("/api/questionnaire/recycle", {
        questionnaireID: this.$route.query.qid,
        // questionnaireID: 1,
      })
      .then((Response) => {
        if (Response.data.status != 0) {
          console.log("result ana error");
          console.log(Response.data);
          this.hasFilled = false;
          this.$message({
            message: Response.data.msg,
            type: "error",
          });
        } else {
          this.questionnaire = Response.data.data.questionnaire;
          console.log("result ana here");
          console.log(Response.data);
          console.log(this.questionnaire.questions[0]);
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

    var url = location.href;
    this.qid = url.split("=")[1];
  },
  data() {
    return {
      dialogPdfVisible: false,
      qid: "",
      jsonExcel: [],
      questionnaire: [],
      excelList: [],
      hasFilled: true,
      loading: true,
      dialogLogsVisible: true,
      //   [
      //     ["id", "姓名",'性别', "第一题"],
      //     [1, '张三', '男','苹果'],
      //     [2, '李四', '男','西瓜'],
      //     [3, '王五', '女','香蕉'],
      //   ],
      //   {
      //     id: "q01",
      //     title: "关于水果偏好的调查",
      //     questions: [
      //       {
      //         id: 1,
      //         topic: "姓名",
      //         type: "填空",
      //         popup: false,
      //         answerNumber: 4,
      //         must: true,
      //         detailList: [
      //           {
      //             userID: 1,
      //             answerTime: "2021-8-21 15:06",
      //             text: "xxy",
      //           },
      //           {
      //             userID: 2,
      //             answerTime: "2021-8-21 16:06",
      //             text: "jyx",
      //           },
      //           {
      //             userID: 3,
      //             answerTime: "2021-8-21 17:06",
      //             text: "hhy",
      //           },
      //           {
      //             userID: 4,
      //             answerTime: "2021-8-21 18:06",
      //             text: "hdj",
      //           },
      //         ],
      //       },
      //       {
      //         id: 2,
      //         topic: "性别",
      //         type: "单选",
      //         popup: false,
      //         answerNumber: 25,
      //         must: true,
      //         detailList: [
      //           {
      //             userID: 1,
      //             answerTime: "2021-8-21 18:06",
      //             text: "M",
      //           },
      //           {
      //             userID: 2,
      //             answerTime: "2021-8-21 18:08",
      //             text: "F",
      //           },
      //         ],
      //         xdata: ["M", "F"],
      //         Data: [5, 20],
      //         showType: "table",
      //       },
      //       {
      //         id: 3,
      //         topic: "喜欢的水果",
      //         type: "多选",
      //         popup: false,
      //         detailList: [],
      //         answerNumber: 25,
      //         must: true,
      //         xdata: ["苹果", "梨", "西瓜", "草莓"],
      //         Data: [13, 12, 23, 22],
      //         showType: "table",
      //       },
      //       {
      //         id: 4,
      //         topic: "讨厌的水果",
      //         type: "多选",
      //         popup: false,
      //         detailList: [],
      //         num: 0,
      //         isRequired: true,
      //         xdata: [],
      //         Data: [],
      //         showType: "table",
      //       },
      //       {
      //         id: 5,
      //         topic: "你对苹果的喜爱程度",
      //         type: "评分",
      //         popup: false,
      //         detailList: [],
      //         answerNumber: [],
      //         must: true,
      //         xdata: [],
      //         Data: [],
      //         showType: "table",
      //       },
      //       {
      //         id: 6,
      //         topic: "你喜欢的其他水果",
      //         type: "填空",
      //         popup: false,
      //         detailList: [],
      //         answerNumber: 0,
      //         must: false,
      //       },
      //     ],
      //   },
    };
  },
  methods: {
    indexMethod(index) {
      return index + 1;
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

.head {
  padding-top: 20px;
  width: 100%;
}
.head h1 {
  padding-top: 40px;
  text-align: center;
  color: #409eff;
}

.headNum {
  padding-top: 20px;
  width: 100%;
  text-align: center;
}
.headNum span {
  padding-top: 10px;
  font-weight: bold;
  font-size: 20px;
}

.main {
  padding-left: 40px;
  padding-right: 40px;
}

.qHead h4 {
  display: inline;
}

.content {
}

.chart {
  margin-top: 15px;
  margin-bottom: 10px;
  border-radius: 30px;
  border-style: solid;
  border-color: #d8d8d8;
  border-width: 2px;
}

.chart_type {
  width: 60%;
  height: 55px;
  /*background-color: #d8d8d8;*/
  float: right;
  text-align: center;
  padding-top: 10px;
}

.resultExportButton {
  margin-top: 50px;
  margin-left: 30%;
  margin-right: 30%;
  display: flex;
  justify-content: space-between;
}

.resultWarn {
  margin: 0 auto;
  width: 70%;
}

.router-link-active {
  text-decoration: none;
  color: #409eff;
}

.dialogPdf {
  display: flex;
}

.pdfPreview {
  width: 70%;
  margin: 10px;
  border-radius: 20px;
  border-style: solid;
  border-color: #d8d8d8;
  border-width: 2px;
  padding: 20px;
}

.pdfPreButton {
  text-align: center;
  padding-top: 50px;
}

.fillIcon {
  color: #408efc;
  font-weight: bolder;
  font-size: 80px;
  text-align: center;
}

.fillText {
  text-align: center;
  background-color: #408efc;
  color: white;
}

.fillTextMain {
  margin: 0 auto;
  width: 30%;
  padding: 20px;
}

.notFilled {
  margin-top: 20px;
  width: 100%;
}
</style>
