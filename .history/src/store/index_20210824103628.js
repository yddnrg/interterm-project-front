import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

import createPersistedState from "vuex-persistedstate";
export default new Vuex.Store({
  state: {
    isLogin: false,
  },
  mutations: {
    updateState(state) {
      state.isLogin = !state.isLogin;
    },
  },
  actions: {},
  modules: {},
  plugins: [createPersistedState()],
});
