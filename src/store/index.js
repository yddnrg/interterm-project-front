import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

import createPersistedState from "vuex-persistedstate";
export default new Vuex.Store({
  state: {
    isLogin: false,
    userName: "",
    userID: "",
    //如果是投票问卷，登录后检查voteUrl，不为空则跳转
    voteUrl: "1",
  },
  mutations: {
    login(state) {
      state.isLogin = true;
    },
    logout(state) {
      state.isLogin = false;
    },
    nameChange(state, name) {
      state.userName = name;
    },
    setID(state, id) {
      state.userID = id;
    },
    setUrl(state, url) {
      state.voteUrl = url;
    },
    resetUrl(state) {
      state.voteUrl = "";
    },
  },
  actions: {},
  modules: {},
  plugins: [createPersistedState()],
});
