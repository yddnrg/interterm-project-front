import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

Vue.config.productionTip = false;

Axios.defaults.baseURL = "http://localhost:8888/";
Axios.defaults.withCredentials = true;
Vue.prototype.$axios = Axios;

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
