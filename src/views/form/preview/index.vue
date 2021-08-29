<template>
  <div class="preview-container">
    <div class="button-container">
      <el-button type="primary" icon="el-icon-back" @click="$router.back(-1)"
        >返回</el-button
      >
      <el-button type="primary" @click="exportWord">导出为Word</el-button>
    </div>

    <el-scrollbar style="height: 77vh;overflow-x: hidden!important;">
      <project-form :project-config="projectConfig" />
    </el-scrollbar>
  </div>
</template>

<script>
import ProjectForm from "./ProjectForm";
import JSZipUtils from "jszip-utils";
import JSZip from "pizzip";
import Docxtemplater from "docxtemplater";
import { saveAs } from "file-saver";
import { dbDataConvertForItemJson } from "@/utils/convert";

export default {
  name: "PreView",
  components: {
    ProjectForm,
  },
  data() {
    return {
      projectKey: null,
      projectConfig: {
        projectKey: "",
        showBtns: true,
      },
      typeMap: {
        INPUT: "填空题",
        TEXTAREA: "填空题",
        SELECT: "不定项选择题",
        RADIO: "单选题",
        CHECKBOX: "多选题",
        RATE: "评分题",
        INPUT_MAP: "填空题",
      },
      baseInfo: {},
      question: [],
    };
  },
  mounted() {
    this.projectKey = this.$route.query.key;
    this.$set(this.projectConfig, "projectKey", this.projectKey);
    this.$set(this.projectConfig, "projectKey", this.projectKey);
    this.$axios
      .post("/api/previewQuestionnaire", {
        qid: this.$route.query.key,
      })
      .then((res) => {
        if (res.data.data) {
          let serialNumber = 1;
          let questions = res.data.data.questionList.map((item) => {
            let projectItem = dbDataConvertForItemJson(item);
            console.log(projectItem);
            let question = {};
            question.index = serialNumber;
            serialNumber++;
            question.type = this.typeMap[projectItem.typeId];
            question.content = projectItem.__config__.label;
            if (
              ["el-checkbox-group", "el-radio-group", "el-select"].indexOf(
                projectItem.__config__.tag
              ) > -1
            ) {
              let cnt = 1;
              question.questionOptions = projectItem.__slot__.options.map(
                (opt) => {
                  let option = opt;
                  option.num = cnt;
                  cnt++;
                  return option;
                }
              );
            }
            return question;
          });
          this.question = questions;
          this.baseInfo.title = res.data.data.questionnaire.title;
          this.baseInfo.description = res.data.data.questionnaire.description;
          console.log("question");
          console.log(questions);
        }
      });
  },
  methods: {
    exportWord() {
      const _this = this;
      JSZipUtils.getBinaryContent("test.docx", function(error, content) {
        // 抛出异常
        if (error) {
          throw error;
        }
        // 创建一个JSZip实例，内容为模板的内容
        let zip = new JSZip(content);
        // 创建并加载docxtemplater实例对象
        let doc = new Docxtemplater().loadZip(zip);
        // 设置模板变量的值
        doc.setData({
          ..._this.baseInfo,
          ..._this.types,
          question: _this.question,
        });
        try {
          // 用模板变量的值替换所有模板变量
          doc.render();
        } catch (error) {
          // 抛出异常
          // let e = {
          //   message: error.message,
          //   name: error.name,
          //   stack: error.stack,
          //   properties: error.properties,
          // }
          _this.$message.error("导出报表失败");
          throw error;
        }

        // 生成一个代表docxtemplater对象的zip文件（不是一个真实的文件，而是在内存中的表示）
        let out = doc.getZip().generate({
          type: "blob",
          mimeType:
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        });
        // 将目标文件对象保存为目标类型的文件，并命名
        saveAs(out, "问卷.docx");
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.preview-container {
  margin: 0;
  padding-top: 30px;
  background-color: #f7f7f7;
  .button-container {
    font-size: 22px;
    font-weight: 550;
    cursor: pointer;
    margin-left: 3%;
  }
}
</style>
