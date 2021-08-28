<template>
  <div class="project-form">
    <div class="">
      <h4 class="form-name-text" style="text-align: center;">
        {{ formConf.title }}
      </h4>
      <div class="form-name-text describe-html" v-html="formConf.description" />
      <el-divider />
      <parser :key="parserKey" :form-model="formModel" :label-form-model="labelFormModel" :form-conf="formConf" @submit="submitForm" />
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
      // 项目种类  1 普通  2模板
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
        fields: [
          {
            typeId: "INPUT",
            __config__: {
              label: "单行文本",
              labelWidth: null,
              showLabel: true,
              changeTag: true,
              tag: "el-input",
              tagIcon: "input",
              required: true,
              layout: "colFormItem",
              span: 24,
              document: "https://element.eleme.cn/#/zh-CN/component/input",
              regList: null,
              formId: 1,
            },
            __slot__: {
              prepend: "",
              append: "",
            },
            placeholder: "请输入单行文本",
            style: {
              width: "100%",
            },
            clearable: true,
            "prefix-icon": "",
            "suffix-icon": "",
            maxlength: null,
            "show-word-limit": false,
            readonly: false,
            disabled: false,
            dId: 32,
            sort: 65536,
            displayType: false,
            regList: null,
            formItemId: 1,
            __vModel__: "field1",
            serialNumber: 1,
          },
          {
            typeId: "CHECKBOX",
            __config__: {
              label: "多选框组",
              tag: "el-checkbox-group",
              tagIcon: "checkbox",
              defaultValue: [],
              span: 24,
              showLabel: true,
              showRegList: false,
              labelWidth: null,
              layout: "colFormItem",
              optionType: "default",
              required: true,
              regList: null,
              changeTag: true,
              border: false,
              document: "https://element.eleme.cn/#/zh-CN/component/checkbox",
              formId: 2,
            },
            __slot__: {
              options: [
                {
                  label: "选项一",
                  value: 1,
                },
                {
                  label: "选项二",
                  value: 2,
                },
              ],
            },
            style: {},
            size: "medium",
            disabled: false,
            dId: 33,
            sort: 131072,
            displayType: false,
            regList: "null",
            placeholder: "此题为必填项目",
            formItemId: 2,
            __vModel__: "field2",
            serialNumber: 2,
          },
        ],
        logicShowRule: {},
        projectKey: "123",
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
        showNumber: true,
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
    this.formConf.projectKey = this.$route.query.key;
    if (this.$route.query.kind) {
      this.formConf.projectKind = this.$route.query.kind;
    }
    this.formConf.formBtns = true;
    this.formConf.size = window.innerWidth < 480 ? "medium" : "small";
  },
  async mounted() {
    this.$axios.get("/user/project/details/").then((res) => {
      if (res.data) {
        let serialNumber = 1;
        let fields = res.data.projectItems.map((item) => {
          let projectItem = dbDataConvertForItemJson(item);
          projectItem.serialNumber = serialNumber;
          projectItem.logicShow = !logicItemMap.get(projectItem.formItemId);
          serialNumber++;
          return projectItem;
        });
        this.formConf.fields = fields;
        if (res.data.project) {
          this.formConf.title = res.data.project.name;
          document.title = res.data.project.name;
          this.formConf.description = res.data.project.describe;
        }
        this.startParser = true;
      }
    });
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

@media screen and (max-width: 750px) {
  .project-form {
    margin: 0;
    width: 100% !important;
    background-color: white;
  }
  .logo-img {
    max-height: 2.94rem;
  }
  .submit-btn-form-item {
    text-align: center;
  }
  .submit-btn-form-item button {
    width: 80%;
  }
  .project-form .describe-html img {
    width: 95vw !important;
  }
}
</style>
