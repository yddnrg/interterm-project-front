<template>
  <div class="form-edit-container">
    <div class="left-board">
      <el-scrollbar class="left-scrollbar">
        <div class="components-list">
          <div class="editorType">
            <span>问卷类型:</span>
            <span style="color:#408efc">{{ questionnaireType }}</span>
          </div>
          <el-divider></el-divider>
          <div v-for="(item, listIndex) in leftComponents" :key="listIndex">
            <div class="components-title">
              {{ item.title }}
            </div>
            <draggable
              :clone="cloneComponent"
              :group="{ name: 'componentsGroup', pull: 'clone', put: false }"
              :list="item.list"
              :sort="false"
              class="components-draggable"
              draggable=".components-item"
              @end="onEnd"
            >
              <div
                v-for="(element, index) in item.list"
                :key="index"
                class="components-item"
                @click="addComponent(element)"
              >
                <div class="components-body">
                  {{ element.__config__.label }}
                </div>
              </div>
            </draggable>
          </div>
          <div class="editor-button">
            <el-button type="primary" @click="getDialogInfo">问卷设置</el-button
            ><br /><br />
            <el-button type="primary" @click="previewHandle">预览</el-button
            ><br />
            <el-button type="primary" @click="saveAndBack">保存并返回</el-button
            ><br />
            <p class="desc">问卷会在编辑中自动保存哦~</p>
          </div>
        </div>
      </el-scrollbar>
    </div>
    <div class="center-board">
      <el-scrollbar class="center-scrollbar">
        <el-row
          v-if="formConf"
          :gutter="formConf.gutter"
          class="center-board-row"
        >
          <el-row align="middle" justify="center" type="flex">
            <el-col class="form-head-title">
              <h4
                class="form-name-text"
                contenteditable="true"
                @blur="
                  (event) => {
                    this.formConf.title = event.target.innerText;
                    this.saveProjectInfo();
                  }
                "
              >
                {{ formConf.title }}
              </h4>
            </el-col>
          </el-row>
          <el-row align="middle" justify="center" type="flex">
            <el-col class="form-head-desc">
              <p
                class="form-name-text"
                contenteditable="true"
                @blur="
                  (event) => {
                    formConf.description = event.target.innerText;
                    this.saveProjectInfo();
                  }
                "
              >
                {{ formConf.description }}
              </p>
            </el-col>
          </el-row>
          <el-divider class="form-head-divider" />
          <el-form
            :disabled="formConf.disabled"
            :label-position="formConf.labelPosition"
            :label-width="formConf.labelWidth + 'px'"
            :size="formConf.size"
          >
            <draggable
              :animation="340"
              :list="drawingList"
              class="drawing-board"
              group="componentsGroup"
              @end="onItemEnd"
            >
              <draggable-item
                v-for="(item, index) in drawingList"
                :key="item.renderKey"
                :active-id="activeId"
                :current-item="item"
                :drawing-list="drawingList"
                :form-conf="formConf"
                :index="index"
                @activeItem="activeFormItem"
                @changeLabel="changeLabel"
                @copyItem="drawingItemCopy"
                @deleteItem="drawingItemDelete"
              />
            </draggable>
            <div v-show="!drawingList.length" class="empty-info">
              <p>从左侧拖入或点选组件进行问卷设计</p>
            </div>
          </el-form>
        </el-row>
      </el-scrollbar>
    </div>
    <right-panel
      v-if="activeData"
      :active-data="activeData"
      :form-conf="formConf"
      :show-field="!!drawingList.length"
      :project-type="projectType"
      @tag-change="tagChange"
      @data-change="updateProjectItemInfo"
    />

    <!--  问卷设置  -->
    <div>
      <el-dialog
        title="问卷设置"
        :visible.sync="dialogVisible"
        :before-close="dialogCancel"
        width="40%"
      >
        <el-col>
          <div>
            <p
              style="color: red"
              v-if="
                settings.startDate !== null && settings.startDate < new Date()
              "
            >
              起始时间不能小于当前时间
            </p>
            <span>起始时间</span>
            <el-date-picker
              v-model="settings.startDate"
              type="datetime"
              placeholder="选择问卷开始时间"
              @change="checkStartDate"
              name="start"
              id="start"
            >
            </el-date-picker>
          </div>
        </el-col>
        <el-col>
          <div>
            <p
              style="color: red"
              v-if="
                settings.endDate !== null &&
                  (settings.endDate < settings.startDate ||
                    settings.endDate < new Date())
              "
            >
              结束时间不能小于起始时间
            </p>
            <span>结束时间</span>
            <el-date-picker
              v-model="settings.endDate"
              type="datetime"
              placeholder="选择问卷结束时间"
              @change="checkEndDate"
            >
            </el-date-picker>
          </div>
        </el-col>
        <el-col>
          <div>
            <span>最大填写人数</span>
            <el-input-number
              size="medium"
              v-model="settings.maxNum"
              :min="0"
              placeholder="人数"
            />
          </div>
        </el-col>
        <el-col>
          <div>
            <span>是否只能填写一次(登录填写)</span>
            <el-switch v-model="onlyOnce" />
          </div>
        </el-col>
        <el-col>
          <div>
            <span>是否显示序号</span>
            <el-switch v-model="showNum" />
          </div>
        </el-col>
        <span slot="footer" class="dialog-footer">
          <el-button @click="dialogCancel">取 消</el-button>
          <el-button type="primary" @click="changeSettings">确 定</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import draggable from "vuedraggable";
import { debounce } from "throttle-debounce";
import RightPanel from "./RightPanel";

import {
  formConf,
  inputComponents,
  selectComponents,
  geoComponents,
} from "@/components/generator/config";
import { deepClone } from "@/utils";
import { dbDataConvertForItemJson, formItemConvertData } from "@/utils/convert";
import drawingDefalut from "@/components/generator/drawingDefalut";
import DraggableItem from "./DraggableItem";
import { saveDrawingList, saveIdGlobal } from "@/utils/db";

let oldActiveId;
let tempActiveData;
let idGlobal;

export default {
  components: {
    draggable,
    RightPanel,
    DraggableItem,
  },
  data() {
    return {
      idGlobal,
      formConf: null,
      editDescription: true,
      inputComponents,
      selectComponents,
      labelWidth: 100,
      drawingList: drawingDefalut,
      drawingData: {},
      activeId: drawingDefalut.length != 0 ? drawingDefalut[0].formId : 0,
      formData: {},
      dialogVisible: false, // 显示问卷设置的弹窗
      generateConf: null,
      showFileName: false,
      activeData: drawingDefalut ? drawingDefalut[0] : null,
      saveDrawingListDebounce: debounce(340, saveDrawingList),
      saveIdGlobalDebounce: debounce(340, saveIdGlobal),
      questionnaireType: "",
      projectKey: "",
      settings: {
        startDate: null, // 问卷设置中的起始时间
        endDate: null, // 截止时间
        maxNum: 0, // 最大问卷数量
      },
      projectType: 0,
      leftComponents: [
        {
          title: "输入型组件",
          list: inputComponents,
        },
        {
          title: "选择型组件",
          list: selectComponents,
        },
        {
          title: "地理型组件",
          list: geoComponents,
        },
      ],
      onlyOnce: false,
      showNum: false,
    };
  },
  computed: {},
  watch: {
    // eslint-disable-next-line func-names
    "activeData.__config__.label": function(val, oldVal) {
      console.log("监听到当前选中组件标题变化");
      if (
        this.activeData.placeholder === undefined ||
        !this.activeData.__config__.tag ||
        oldActiveId !== this.activeId
      ) {
        return;
      }
      this.activeData.placeholder =
        this.activeData.placeholder.replace(oldVal, "") + val;
    },
    activeId: {
      handler(val) {
        oldActiveId = val;
      },
      immediate: true,
    },
    drawingList: {
      handler(val) {
        console.log("drawingList改变");
        this.saveDrawingListDebounce(val, this.projectKey);
        if (val.length === 0) this.idGlobal = 100;
      },
      deep: true,
    },
    idGlobal: {
      handler(val) {
        if (val) {
          this.saveIdGlobalDebounce(val, this.projectKey);
        }
      },
      immediate: true,
    },
  },
  mounted() {
    // 复制对象 避免修改改变原始对象
    this.formConf = JSON.parse(JSON.stringify(formConf));
    // 项目key
    this.projectKey = this.$route.query.key;
    console.log(this.projectKey);
    // 从服务端获取
    this.queryProjectItems();
    // 获取表单配置
    this.$axios
      .post(`/api/questionnaire_info`, { qid: parseInt(this.projectKey) })
      .then((res) => {
        console.log("questionnaire info");
        console.log(res);
        this.formConf.title = res.data.data.Questionnaire.title;
        this.formConf.description = res.data.data.Questionnaire.description;
        this.projectType = res.data.data.Questionnaire.questionnaireType;
        this.settings = res.data.data.Settings;
        this.onlyOnce = res.data.data.Questionnaire.onlyOnce;
      });
    // 全局组件Id

    this.$axios
      .post("/api/questionnaire/get_max_formItemId", {
        projectKey: this.projectKey,
      })
      .then((res) => {
        this.idGlobal = res.data.data.formItemId
          ? res.data.data.formItemId
          : 100;
        console.log(this.idGlobal);
      });

    let myType = this.$route.query.type;
    if (myType === "0") {
      console.log(0);
      this.questionnaireType = "基础问卷";
    } else if (myType === "1") {
      this.questionnaireType = "投票问卷";
    } else if (myType === "2") {
      this.questionnaireType = "报名问卷";
    } else if (myType === "3") {
      this.questionnaireType = "考试问卷";
    } else if (myType === "4") {
      this.questionnaireType = "疫情打卡问卷";
    }
  },
  methods: {
    saveAndBack() {
      this.$message.success("保存成功");
      this.$router.back(-1);
    },
    saveProjectInfo: debounce(430, true, function() {
      console.log("save project");
      this.$axios
        .post("/api/updateQuestionnaire", {
          qid: this.projectKey,
          title: this.formConf.title,
          description: this.formConf.description,
        })
        .then(() => {});
    }),
    updateProjectItemInfo(val) {
      console.log("update Item");
      if (
        ["el-checkbox-group", "el-radio-group"].indexOf(val.__config__.tag) > -1
      ) {
        val.__slot__.options.forEach((item) => {
          if (item.tot != 0) {
            item.rest = item.tot;
          }
        });
      }

      let data = formItemConvertData(val, this.projectKey);
      console.log(data);
      this.$axios
        .post("/api/questionnaire/update_question", data)
        .then((res) => {
          console.log(res);
        });
    },
    deleteProjectItemInfo(val) {
      console.log("delete Item");
      let data = formItemConvertData(val, this.projectKey);
      this.$axios
        .post("/api/questionnaire/delete_question", {
          projectKey: data.projectKey,
          formItemId: data.formItemId,
        })
        .then((res) => {
          console.log(res.status);
        });
    },
    async saveProjectItemInfo(item) {
      console.log("save Item");
      let isSuccess = false;
      let params = formItemConvertData(item, this.projectKey);
      console.log(params);
      let pItem = item;
      await this.$axios
        .post("/api/questionnaire/create_question", params)
        .then((res) => {
          console.log(res);
          pItem.sort = res.data.data.question.sort;
          isSuccess = true;
        });
      return isSuccess;
    },
    queryProjectItems() {
      console.log("查询project内的item");
      this.$axios
        .post("/api/questionnaire/list_question", {
          projectKey: this.projectKey,
        })
        .then((res) => {
          console.log("item info");
          console.log(res);
          this.drawingList = res.data.data.questionList.map((item) =>
            dbDataConvertForItemJson(item)
          );
          console.log(dbDataConvertForItemJson(res.data.data.questionList[0]));
        });
    },
    activeFormItem(currentItem) {
      console.log("activeFormItem");
      this.activeData = currentItem;
      this.activeId = currentItem.__config__.formId;
    },
    changeLabel(currentItem, value) {
      console.log(currentItem);
      console.log(value);
    },
    onEnd(obj) {
      console.log("左侧拖拽函数");
      if (obj.from !== obj.to) {
        this.activeData = tempActiveData;
        this.activeId = this.idGlobal;
        this.saveProjectItemInfo(tempActiveData).then(() => {
          this.onItemEnd(obj);
        });
      }
    },
    onItemEnd(obj) {
      console.log("project内拖拽");
      let params = { projectKey: this.projectKey };
      if (this.drawingList[obj.newIndex - 1]) {
        let sort1 = this.drawingList[obj.newIndex - 1].sort;
        params.beforePosition = sort1;
      }
      if (this.drawingList[obj.newIndex + 1]) {
        let sort2 = this.drawingList[obj.newIndex + 1].sort;
        params.afterPosition = sort2;
      }
      params.formItemId = this.drawingList[obj.newIndex].__config__.formId;
      console.log(params);
      if (params.beforePosition || params.afterPosition) {
        if (!params.beforePosition) {
          params.beforePosition = 0;
        } else if (!params.afterPosition) {
          params.afterPosition = 0;
        }
        this.$axios.post("/api/questionnaire/sort", params).then((res) => {
          this.drawingList[obj.newIndex].sort = res.data.data.sort;
        });
      }
    },
    addComponent(item) {
      console.log("添加组件");
      const clone = this.cloneComponent(item);
      this.saveProjectItemInfo(clone);
      this.drawingList.push(clone);
      this.activeFormItem(clone);
    },
    cloneComponent(origin) {
      console.log("克隆组件");
      const clone = deepClone(origin);
      const config = clone.__config__;
      config.span = this.formConf.span; // 生成代码时，会根据span做精简判断
      this.createIdAndKey(clone);
      clone.placeholder !== undefined && (clone.placeholder += config.label);
      tempActiveData = clone;
      return tempActiveData;
    },
    createIdAndKey(item) {
      console.log("创建ItemId");
      const config = item.__config__;
      config.formId = ++this.idGlobal;
      console.log(this.idGlobal);
      config.renderKey = `${config.formId}${+new Date()}`; // 改变renderKey后可以实现强制更新组件
      if (config.layout === "colFormItem") {
        item.__vModel__ = `field${this.idGlobal}`;
      } else if (config.layout === "rowFormItem") {
        config.componentName = `row${this.idGlobal}`;
        !Array.isArray(config.children) && (config.children = []);
        delete config.label; // rowFormItem无需配置label属性
      }
      if (Array.isArray(config.children)) {
        config.children = config.children.map((childItem) =>
          this.createIdAndKey(childItem)
        );
      }
      return item;
    },
    drawingItemCopy(item, list) {
      console.log("组件复制");
      let clone = deepClone(item);
      clone = this.createIdAndKey(clone);
      list.push(clone);
      this.activeFormItem(clone);
      this.saveProjectItemInfo(clone);
    },
    drawingItemDelete(index, list) {
      console.log("组件删除");
      let item = list[index];
      list.splice(index, 1);
      this.$nextTick(() => {
        const len = this.drawingList.length;
        if (len) {
          this.activeFormItem(this.drawingList[len - 1]);
        }
      });
      this.deleteProjectItemInfo(item);
    },
    tagChange(newTag) {
      console.log("newTag");
      console.log(newTag);
      newTag = this.cloneComponent(newTag);
      const config = newTag.__config__;
      newTag.__vModel__ = this.activeData.__vModel__;
      newTag.sort = this.activeData.sort;
      config.formId = this.activeId;
      config.span = this.activeData.__config__.span;
      this.activeData.__config__.tag = config.tag;
      this.activeData.__config__.tagIcon = config.tagIcon;
      this.activeData.__config__.document = config.document;
      this.activeData.typeId = newTag.typeId;
      if (
        typeof this.activeData.__config__.defaultValue ===
        typeof config.defaultValue
      ) {
        config.defaultValue = this.activeData.__config__.defaultValue;
      }
      Object.keys(newTag).forEach((key) => {
        if (this.activeData[key] !== undefined) {
          newTag[key] = this.activeData[key];
        }
      });
      this.activeData = newTag;
      this.updateProjectItemInfo(newTag);
      this.updateDrawingList(newTag, this.drawingList);
    },
    updateDrawingList(newTag, list) {
      console.log("updateDrawingList");
      const index = list.findIndex(
        (item) => item.__config__.formId === this.activeId
      );
      if (index > -1) {
        list.splice(index, 1, newTag);
      } else {
        list.forEach((item) => {
          if (Array.isArray(item.__config__.children))
            this.updateDrawingList(newTag, item.__config__.children);
        });
      }
    },
    previewHandle() {
      this.$router.push({
        path: "/preview",
        query: { key: this.projectKey },
      });
    },
    dialogCancel() {
      this.dialogVisible = false;
      this.settings = [];
    },
    changeSettings() {
      this.onlyOnceChange();
      this.showNumChange();
      this.$axios
        .post("/api/changeSettings", {
          startDate:
            this.settings.startDate == null
              ? null
              : new Date(this.settings.startDate).Format("yyyy-MM-dd hh:mm:ss"),
          endDate:
            this.settings.endDate == null
              ? null
              : new Date(this.settings.endDate).Format("yyyy-MM-dd hh:mm:ss"),
          maxNum: this.settings.maxNum,
          qid: this.projectKey,
        })
        .then((res) => {
          console.log("changeSettings info: " + res);
          this.$message({
            type: "success",
            message: "修改成功",
          });
        });
      this.dialogVisible = false;
    },
    onlyOnceChange() {
      this.$axios
        .post("/api/change_onlyOnce", {
          qid: this.projectKey,
          onlyOnce: this.onlyOnce,
        })
        .then((res) => {
          console.log(res);
        });
    },
    showNumChange() {
      this.$axios
        .post("/api/updateQuestionnaireShowNum", {
          qid: this.projectKey,
          showNum: this.showNum,
        })
        .then((res) => {
          console.log(res);
        });
    },
    getDialogInfo() {
      this.$axios
        .post(`/api/questionnaire_info`, { qid: parseInt(this.projectKey) })
        .then((res) => {
          console.log("questionnaire info");
          console.log(res);
          this.formConf.title = res.data.data.Questionnaire.title;
          this.formConf.description = res.data.data.Questionnaire.description;
          this.projectType = res.data.data.Questionnaire.questionnaireType;
          this.settings = res.data.data.Settings;
          this.onlyOnce = res.data.data.Questionnaire.onlyOnce;
          this.showNum = res.data.data.Questionnaire.showNum;
          this.dialogVisible = true;
        });
    },
    checkStartDate() {
      if (this.settings.startDate < new Date()) {
        console.log("起始时间不能小于当前时间");
        this.settings.startDate = null;
      }
    },
    checkEndDate() {
      var flag;
      if (this.settings.startDate === null)
        flag = new Date(this.settings.endDate) - new Date() - 1000;
      else
        flag =
          new Date(this.settings.endDate) - new Date(this.settings.startDate);
      if (flag <= 0) {
        console.log("结束时间不能小于起始时间");
        this.settings.endDate = null;
      }
    },
  },
  async created() {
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

<style lang="scss">
@import "@/assets/styles/form/home";
@import "@/assets/styles/form/index";
</style>
<style lang="scss" scoped>
.form-edit-container {
  margin: -8px;
}
.left-board {
  margin-left: 10px;
  margin-top: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.center-board {
  .center-board-row {
    margin-right: 10px;
  }

  .form-head-title {
    padding: 0 10px;
    text-align: center;

    .form-name-text:hover {
      border: 1px dashed #7b7b7b;
      min-height: 100px;
    }
  }

  .form-head-desc {
    padding: 0 10px;
  }

  .form-head-divider {
    margin-right: 10px;
    margin-left: 10px;
    width: auto;
  }
}

.center-scrollbar {
  border-radius: 10px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.right-board {
  margin-right: 20px;
  margin-top: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.previewButton {
  margin-top: 30px;
  text-align: center;
}

.el-icon-back {
  font-size: 22px;
  font-weight: 550;
  cursor: pointer;
  color: #000;
  margin-right: 75px;

  &:hover {
    color: rgb(32, 160, 255);
  }
}

.el-dialog .el-col {
  padding-bottom: 30px;
  span {
    padding-right: 20px;
  }
}

.editor-button {
  margin-top: 38%;
  text-align: center;
  .el-button {
    width: 160px;
    margin-bottom: 10px;
  }
}

.components-list {
  margin-top: 20px;
}

.editorType {
  font-size: 18px;
  font-weight: bold;
}

.desc {
  font-size: 14px;
  font-weight: 400;
  color: #8d8e91;
  text-align: center;
}
</style>
