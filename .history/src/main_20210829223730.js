import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

//注册element-ui
import ElementUI from "element-ui";
import "element-ui/lib/theme-chalk/index.css";

import Axios from "axios";

import _ from "lodash";

import GlobalCompnent from "@/components/GlobalCompnent.js";

Vue.use(GlobalCompnent);

Vue.config.productionTip = false;

//复制至剪切板的组件
import VueClipboard from 'vue-clipboard2' 
VueClipboard.config.autoSetContainer = true
Vue.use(VueClipboard)

//注册element-ui
Vue.use(ElementUI);

//设置axios
// Axios.defaults.baseURL = "http://82.156.8.22:8888/"; //后端url
Axios.defaults.baseURL = "http://localhost:8888/"; //后端url
Axios.defaults.withCredentials = true;
Vue.prototype.$axios = Axios;
Vue.prototype.$_ = _;

//echarts
import * as echarts from "echarts/core";
import "echarts/lib/component/tooltip";
import "echarts/lib/component/grid";
import "echarts/lib/component/title";
import { LineChart } from "echarts/charts";
echarts.use([LineChart]);

//pdf
import vueToPdf from "vue-to-pdf";
Vue.use(vueToPdf);
import htmlToPdf from "./components/result/htmlToPdf";
Vue.use(htmlToPdf);

//excel
import JsonExcel from "vue-json-excel";
Vue.component("downloadExcel", JsonExcel);

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");

//

import Vuex from 'vuex';
import vuexI18n from 'vuex-i18n';
Vue.use(VueResource);
Vue.use(Vuex);
// const store = new Vuex.Store({
//     modules: {
//         i18n: vuexI18n.store
//     }
// });
Vue.use(vuexI18n.plugin, store);
const translationsEn = {
    "content": "This is some {type} content"
};
 
// translations can be kept in separate files for each language
// i.e. resources/i18n/de.json.
// add translations directly to the application
Vue.i18n.add('en', translationsEn);
 
// set the start locale to use

