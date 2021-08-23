import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

//注册element-ui
import ElementUI from "element-ui";
import "element-ui/lib/theme-chalk/index.css";

import Axios from "axios";

Vue.config.productionTip = false;

//注册element-ui
Vue.use(ElementUI);

//设置axios
Axios.defaults.baseURL = "http://localhost:8888/"; //后端url
Axios.defaults.withCredentials = true;
Vue.prototype.$axios = Axios;

//引入echarts
import echarts from 'echarts'
Vue.prototype.$echarts = echarts

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
