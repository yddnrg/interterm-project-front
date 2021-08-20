import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
//注册element-ui
import ElementUI from "element-ui";
import "element-ui/lib/theme-chalk/index.css";

<<<<<<< Updated upstream
import ElementUI from "element-ui"
import "element-ui/lib/theme-chalk/index.css"

import Axios from 'axios'

Vue.config.productionTip = false

//注册element-ui
Vue.use(ElementUI)

//设置axios
Axios.defaults.baseURL = 'http://localhost:8888/'//后端url
Axios.defaults.withCredentials = true
Vue.prototype.$axios = Axios


Vue.config.productionTip = false
=======
import Axios from "axios";

Vue.use(ElementUI);

Vue.config.productionTip = false;

Axios.defaults.baseURL = "http://localhost:8888/";
Axios.defaults.withCredentials = true;
Vue.prototype.$axios = Axios;
>>>>>>> Stashed changes

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
