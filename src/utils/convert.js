/**
 *  处理项目数据
 *
 */
import _ from "lodash";
import {
  inputComponents,
  selectComponents,
  geoComponents,
} from "@/components/generator/config";

/**
 * 表单json转换为后台需要的对象
 * @param item
 */
export function formItemConvertData(item, projectKey) {
  let data = {
    type: item.typeId,
    formItemId: item.__config__.formId,
    label: item.__config__.label,
    score: item.__config__.score,
    answer: item.__config__.answer,
    defaultValue: item.__config__.defaultValue,
    required: item.__config__.required,
    placeholder: item.placeholder,
    regList: JSON.stringify(item.__config__.regList),
    showLabel: item.__config__.showLabel,
    span: item.__config__.span,
    displayType: item.__config__.displayType,
    projectKey: projectKey,
  };
  let expand = {};
  let param = dataParams[item.typeId];
  if (param) {
    Object.keys(param).forEach((key) => {
      let value = _.get(item, param[key]);
      _.set(expand, key, value);
    });
    _.set(data, "expand", JSON.stringify(expand));
  }
  console.log("convert")
  console.log(data);
  return data;
}

// 类型关系map
let typeMap = new Map();

/**
 * 后台存储的数据转换为elementui表单需要的Json
 * @param data
 */
export function dbDataConvertForItemJson(data) {
  // console.log(data)
  let { required, placeholder } = data;
  if (required && !placeholder) {
    // 必填项目验证未填默认提示语
    data.placeholder = "此题为必填项目";
  }
  if (!typeMap.size > 0) {
    // 根据类型获取默认数据
    _.concat(inputComponents, selectComponents, geoComponents).forEach(
      (item) => {
        typeMap.set(item.typeId, item);
      }
    );
  }
  const defaultJsonItem = typeMap.get(data.questionType);
  let jsonItem = _.cloneDeep(defaultJsonItem);
  let param = dataParams[data.questionType];
  let expandTmp = JSON.parse(data.expand);
  if (param) {
    Object.keys(param).forEach((key) => {
      let value = _.get(expandTmp, key);
      _.set(jsonItem, param[key], value);
    });
  }
  jsonItem.dId = data.questionID;
  jsonItem.sort = data.questionSort;
  jsonItem.typeId = data.questionType;
  jsonItem.displayType = data.displayType;
  jsonItem.__config__.span = data.span;
  jsonItem.__config__.formId = data.formItemId;
  jsonItem.__config__.label = data.label;
  jsonItem.__config__.score = data.score;
  jsonItem.__config__.answer = data.answer;
  jsonItem.__config__.required = data.required;
  jsonItem.__config__.regList = [];
  jsonItem.__config__.showLabel = data.showLabel;
  if (data.defaultValue) {
    if (data.defaultValue.json) {
      jsonItem.__config__.defaultValue = JSON.parse(data.defaultValue.value);
    } else {
      jsonItem.__config__.defaultValue = data.defaultValue.value;
    }
  }
  // 不同项目地址区分 动态修改上传地址
  if (jsonItem.action) {
    jsonItem.action = jsonItem.action + data.projectKey;
  }
  jsonItem.regList = data.regList;
  jsonItem.placeholder = data.placeholder;
  jsonItem.formItemId = data.formItemId;
  jsonItem.__vModel__ = "field" + data.formItemId;
  return jsonItem;
}

/**
 *
 * @type {{'1': {maxlength: string, prepend: string, append: string}}}
 *
 */
const dataParams = {
  INPUT: {
    prepend: "__slot__.prepend",
    prefixIcon: "prefix-icon",
    maxlength: "maxlength",
    showWordLimit: "show-word-limit",
    append: "__slot__.append",
  },
  TEXTAREA: {
    minRows: "autosize.minRows",
    maxRows: "autosize.maxRows",
    maxlength: "maxlength",
  },
  SELECT: {
    options: "__slot__.options",
    filterable: "filterable",
    multiple: "multiple",
  },
  RADIO: {
    optionType: "__config__.optionType",
    border: "__config__.border",
    options: "__slot__.options",
    filterable: "filterable",
    size: "size",
    multiple: "props.props.multiple",
  },
  CHECKBOX: {
    optionType: "__config__.optionType",
    size: "size",
    options: "__slot__.options",
    max: "max",
    min: "min",
  }, 
  RATE: {
    max: "max",
    allowHalf: "allow-half",
    showText: "show-text",
    showScore: "show-score",
    disabled: "disabled",
  },
};
