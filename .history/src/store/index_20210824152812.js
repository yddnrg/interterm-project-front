import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

import createPersistedState from "vuex-persistedstate";
export default new Vuex.Store({
  state: {
    isLogin: false,
    userName: "",
  },
  mutations: {
    login(state) {
      state.isLogin = true;
      this.$axios.get("/api/my_info").then((response) => {
        console.log(response.data);
        state.userName = response.data.data.user.userName;
      });
    },
    logout(state) {
      state.isLogin = false;
    },
  },
  actions: {},
  modules: {},
  plugins: [createPersistedState()],
});
