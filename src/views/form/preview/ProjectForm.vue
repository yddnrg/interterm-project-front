<template>
  <div class="project-form">
    <div class="">
      <h4 class="form-name-text" style="text-align: center;">
        {{ formConf.title }}
      </h4>
      <div class="form-name-text describe-html" v-html="formConf.description" />
      <el-divider />
      <parser
        v-if="startParser"
        :key="parserKey"
        :form-model="formModel"
        :label-form-model="labelFormModel"
        :form-conf="formConf"
        @submit="submitForm"
      />
    </div>
  </div>
</template>

<script>
import Parser from "@/components/parser/Parser";
import { dbDataConvertForItemJson } from "@/utils/convert";

window.onload = function() {
  document.addEventListener("touchstart", function(event) {
    if (event.touches.length > 1) {
      event.preventDefault();
    }
  });
  document.addEventListener("gesturestart", function(event) {
    event.preventDefault();
  });
};
export default {
  components: {
    Parser,
  },
  props: {
    projectConfig: {
      projectKey: "",
      showBtns: true,
      projectKind: 1,
    },
  },
  data() {
    return {
      startParser: false,
      formModel: {},
      labelFormModel: {},
      parserKey: +new Date(),
      formConf: {
        fields: [],
        logicShowRule: {},
        projectKey: "",
        projectKind: 1,
        __methods__: {},
        formRef: "elForm",
        formModel: "formData",
        labelFormModel: "labelFormData",
        size: "small",
        labelPosition: "top",
        labelWidth: 100,
        formRules: "rules",
        gutter: 15,
        disabled: false,
        span: 24,
        formBtns: true,
        resetBtn: false,
        submitBtnText: "提交",
        submitBtnColor: "#409EFF",
        showNumber: false,
        unFocusedComponentBorder: true,
      },
    };
  },
  computed: {},
  watch: {},
  beforeCreate() {
    document.querySelector("body").className = "project-body";
  },
  created() {
    this.$axios
      .post(`/api/decode`, { secretKey: this.$route.query.key })
      .then((res) => {
        if (res.data.status == 0) {
          this.formConf.projectKey = res.data.data.qid + "";
        } else {
          this.formConf.projectKey = this.$route.query.key;
        }
        this.$axios
          .post("/api/previewQuestionnaire", {
            qid: this.formConf.projectKey,
          })
          .then((res) => {
            console.log("preview");
            console.log(res.data);
            if (res.data.data) {
              let serialNumber = 1;
              let fields = res.data.data.questionList.map((item) => {
                let projectItem = dbDataConvertForItemJson(item);
                projectItem.serialNumber = serialNumber;
                projectItem.logicShow = true;
                serialNumber++;
                return projectItem;
              });
              this.formConf.fields = fields;
              console.log("fields");
              console.log(this.formConf.fields);
              if (res.data.data.questionnaire) {
                this.formConf.title = res.data.data.questionnaire.title;
                document.title = res.data.data.questionnaire.title;
                this.formConf.description =
                  res.data.data.questionnaire.description;
                this.formConf.showNumber = res.data.data.questionnaire.showNum;
              }
              this.startParser = true;
            }
          });
      });
    if (this.$route.query.kind) {
      this.formConf.projectKind = this.$route.query.kind;
    }
    this.formConf.formBtns = true;
    this.formConf.size = window.innerWidth < 480 ? "medium" : "small";
  },
  async mounted() {
    // this.$axios
    //   .post("/api/previewQuestionnaire", {
    //     qid: this.formConf.projectKey,
    //   })
    //   .then((res) => {
    //     console.log("preview");
    //     console.log(res.data);
    //     if (res.data.data) {
    //       let serialNumber = 1;
    //       let fields = res.data.data.questionList.map((item) => {
    //         let projectItem = dbDataConvertForItemJson(item);
    //         projectItem.serialNumber = serialNumber;
    //         projectItem.logicShow = true;
    //         serialNumber++;
    //         return projectItem;
    //       });
    //       this.formConf.fields = fields;
    //       console.log("fields");
    //       console.log(this.formConf.fields);
    //       if (res.data.data.questionnaire) {
    //         this.formConf.title = res.data.data.questionnaire.title;
    //         document.title = res.data.data.questionnaire.title;
    //         this.formConf.description = res.data.data.questionnaire.description;
    //       }
    //       this.startParser = true;
    //     }
    //   });
  },
  methods: {
    submitForm(data) {
      this.$emit("submit", data);
    },
  },
};
</script>

<style lang="scss">
.project-form {
  margin: 15px auto;
  width: 800px;
  padding: 15px;
  background-repeat: repeat;
  border-radius: 10px;
  background-color: white;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
.project-form .describe-html img {
  max-width: 780px;
  margin: 0px;
}

.project-body::-webkit-scrollbar {
  width: 0 !important;
  background: transparent;
}

.project-body {
  -ms-overflow-style: none;
  overflow: -moz-scrollbars-none;
}

.logo-img {
  max-height: 120px;
}

.submit-btn-form-item {
  text-align: center;
}

.submit-btn-form-item button {
  width: 20%;
}
</style>
