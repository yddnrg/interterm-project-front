<template>
  <div class="nav">
    <div style="width: 100%" id="pdfDom">
      <div class="head">
        <h1>{{ questionnaire.title }}</h1>
      </div>
      <div v-for="item in questionnaire.questions" class="main">
        <div>
          <el-divider></el-divider>
          <div class="qHead">
            <div v-if="item.isRequired" style="display: inline"><span style="color: red;">*</span></div>
            <h4>第{{ item.id }}题：</h4>
            {{ item.topic }} [{{ item.type }}题]
            <br />
          </div>
          <div class="content">
            <div v-if="item.type === '填空'">
              <h5 style="display: inline;padding-right: 60px">本题有效填写人数: {{ item.num }}</h5>
              <el-button type="primary" plain size="small" style="margin-top: 20px" @click="item.popup = true">详细情况</el-button>

              <el-dialog :visible.sync="item.popup" width="70%">
                <div style="padding-bottom: 20px">
                  <h4 style="display: inline;">第{{ item.id }}题：</h4>
                  {{ item.topic }} [{{ item.type }}题]<br />
                </div>
                <el-table :data="item.details" border>
                  <el-table-column type="index" :index="indexMethod" label="序号" width="60"></el-table-column>
                  <el-table-column property="time" label="提交问卷时间" width="190"></el-table-column>
                  <el-table-column property="text" label="答案文本" width="600"></el-table-column>
                  <el-table-column fixed="right" label="查看答卷" width="120">
                    <template slot-scope="scope">
                      <!--                      <el-button type="text">查看答卷</el-button>-->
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
            <div v-else>
              <div class="chart">
                <chartTable :chartInfo="item" v-if="item.showType === 'table'"></chartTable>
                <el-empty v-else-if="item.Data.length === 0" style="height: 170px" :image-size="90"></el-empty>
                <chart :chartInfo="item" v-else></chart>
              </div>
              <div class="chart_type">
                <el-button plain round size="small" style="width: 80px" @click="item.showType = 'table'">表格</el-button>
                <el-button plain round size="small" style="width: 80px" @click="item.showType = 'pie'">饼状图</el-button>
                <el-button plain round size="small" style="width: 80px" @click="item.showType = 'loop'">圆环图</el-button>
                <el-button plain round size="small" style="width: 80px" @click="item.showType = 'bar'">柱状图</el-button>
                <el-button plain round size="small" style="width: 80px" @click="item.showType = 'line'">条形图</el-button>
                <el-button type="primary" plain size="small" @click="item.popup = true">详细情况</el-button>

                <el-dialog :visible.sync="item.popup" width="70%">
                  <div style="padding-bottom: 20px">
                    <h4 style="display: inline;">第{{ item.id }}题：</h4>
                    {{ item.topic }} [{{ item.type }}题]<br />
                  </div>
                  <el-table :data="item.details" border>
                    <el-table-column type="index" :index="indexMethod" label="序号" width="60"></el-table-column>
                    <el-table-column property="time" label="提交问卷时间" width="190"></el-table-column>
                    <el-table-column property="text" label="答案" width="600"></el-table-column>
                    <el-table-column fixed="right" label="查看答卷" width="120">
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
      <div class="resultExportButton">
        <!-- <el-button type="primary" round @click="getPdf('test')">导出为pdf</el-button> -->
        <el-button type="primary" round @click="dialogPdfVisible = true">导出为pdf</el-button>

        <!-- pdf 预览 -->
        <el-dialog title="pdf 导出预览" :visible.sync="dialogPdfVisible">
          <div class="dialogPdf">
            <div class="pdfPreview">
              <div class="head">
                <h1>{{ questionnaire.title }}</h1>
              </div>
              <div v-for="item in questionnaire.questions" class="main">
                <div>
                  <el-divider></el-divider>
                  <div class="qHead">
                    <div v-if="item.isRequired" style="display: inline"><span style="color: red;">*</span></div>
                    <h4>第{{ item.id }}题：</h4>
                    {{ item.topic }} [{{ item.type }}题]
                    <br />
                  </div>
                  <div class="content">
                    <div v-if="item.type === '填空'">
                      <h5 style="display: inline;padding-right: 60px">本题有效填写人数: {{ item.num }}</h5>
                      <el-button type="primary" plain size="small" style="margin-top: 20px" @click="item.popup = true">详细情况</el-button>

                      <el-dialog :visible.sync="item.popup" width="70%">
                        <div style="padding-bottom: 20px">
                          <h4 style="display: inline;">第{{ item.id }}题：</h4>
                          {{ item.topic }} [{{ item.type }}题]<br />
                        </div>
                        <el-table :data="item.details" border>
                          <el-table-column type="index" :index="indexMethod" label="序号" width="60"></el-table-column>
                          <el-table-column property="time" label="提交问卷时间" width="190"></el-table-column>
                          <el-table-column property="text" label="答案文本" width="600"></el-table-column>
                          <el-table-column fixed="right" label="查看答卷" width="120">
                            <template slot-scope="scope">
                              <!--                      <el-button type="text">查看答卷</el-button>-->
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
                    <div v-else>
                      <div class="chart">
                        <chartTable :chartInfo="item" v-if="item.showType === 'table'"></chartTable>
                        <el-empty v-else-if="item.Data.length === 0" style="height: 170px" :image-size="90"></el-empty>
                        <chart :chartInfo="item" v-else></chart>
                      </div>
                      <div class="chart_type">
                        <el-button plain round size="small" style="width: 80px" @click="item.showType = 'table'">表格</el-button>
                        <el-button plain round size="small" style="width: 80px" @click="item.showType = 'pie'">饼状图</el-button>
                        <el-button plain round size="small" style="width: 80px" @click="item.showType = 'loop'">圆环图</el-button>
                        <el-button plain round size="small" style="width: 80px" @click="item.showType = 'bar'">柱状图</el-button>
                        <el-button plain round size="small" style="width: 80px" @click="item.showType = 'line'">条形图</el-button>
                        <el-button type="primary" plain size="small" @click="item.popup = true">详细情况</el-button>

                        <el-dialog :visible.sync="item.popup" width="70%">
                          <div style="padding-bottom: 20px">
                            <h4 style="display: inline;">第{{ item.id }}题：</h4>
                            {{ item.topic }} [{{ item.type }}题]<br />
                          </div>
                          <el-table :data="item.details" border>
                            <el-table-column type="index" :index="indexMethod" label="序号" width="60"></el-table-column>
                            <el-table-column property="time" label="提交问卷时间" width="190"></el-table-column>
                            <el-table-column property="text" label="答案" width="600"></el-table-column>
                            <el-table-column fixed="right" label="查看答卷" width="120">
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
            </div>

            <div style="width:25%">
              <div class="pdfPreButton">
                <el-button type="primary" @click="dialogFormVisible = false" size="medium" round>确 定</el-button>
              </div>
              <div class="pdfPreButton">
                <el-button @click="dialogPdfVisible = false" size="medium" round>取 消</el-button>
              </div>
            </div>
          </div>
        </el-dialog>
      </div>
      <div style="margin-top:60px">
        <div class="resultWarn">
          <el-alert title="多选题比例计算方式：该选项人数/该题作答人数 * 100%" type="info" :closable="false" effect="dark" center show-icon></el-alert>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import chart from "../components/result/chart.vue";
import chartTable from "../components/result/resultTable.vue";
import print from "vue-print-nb";
export default {
  name: "ResultAnalysis",
  components: { chart, chartTable },
  directives: { print },
  mounted() {
    // this.$axios.get('',{
    //     params:{
    //     }
    // })
  },
  data() {
    return {
      dialogPdfVisible: false,
      questionnaire: {
        id: "q01",
        title: "关于水果偏好的调查",
        questions: [
          {
            id: 1,
            topic: "姓名",
            type: "填空",
            popup: false,
            num: 4,
            isRequired: true,
            details: [
              {
                id: 1,
                time: "2021-8-21 15:06",
                text: "xxy",
              },
              {
                id: 2,
                time: "2021-8-21 16:06",
                text: "jyx",
              },
              {
                id: 3,
                time: "2021-8-21 17:06",
                text: "hhy",
              },
              {
                id: 4,
                time: "2021-8-21 18:06",
                text: "hdj",
              },
            ],
          },
          {
            id: 2,
            topic: "性别",
            type: "单选",
            popup: false,
            num: 25,
            isRequired: true,
            details: [
              {
                id: 1,
                time: "2021-8-21 18:06",
                text: "M",
              },
              {
                id: 2,
                time: "2021-8-21 18:08",
                text: "F",
              },
            ],
            xData: ["M", "F"],
            Data: [5, 20],
            showType: "table",
          },
          {
            id: 3,
            topic: "喜欢的水果",
            type: "多选",
            popup: false,
            details: [],
            num: 25,
            isRequired: true,
            xData: ["苹果", "梨", "西瓜", "草莓"],
            Data: [13, 12, 23, 22],
            showType: "table",
          },
          {
            id: 4,
            topic: "讨厌的水果",
            type: "多选",
            popup: false,
            details: [],
            num: 0,
            isRequired: true,
            xData: [],
            Data: [],
            showType: "table",
          },
          {
            id: 5,
            topic: "你对苹果的喜爱程度",
            type: "评分",
            popup: false,
            details: [],
            num: [],
            isRequired: true,
            xData: [],
            Data: [],
            showType: "table",
          },
          {
            id: 6,
            topic: "你喜欢的其他水果",
            type: "填空",
            popup: false,
            details: [],
            num: 0,
            isRequired: false,
          },
        ],
      },
    };
  },
  methods: {
    indexMethod(index) {
      return index + 1;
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
  text-align: center;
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
}

.pdfPreButton {
  margin: 0 auto;
  padding-top: 20px;
}
</style>
