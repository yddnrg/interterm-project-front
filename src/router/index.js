import Vue from "vue";
import VueRouter from "vue-router";
//这里引用路由文件

import accountRouters from "./moudules/AccountRouters.js";
import homeRouters from "./moudules/HomeRouters.js";
import QuestionnireRouters from './moudules/QuestionnireRouters.js'

Vue.use(VueRouter);

//在这里可以添加自己的路由文件
const routes = [
  ...homeRouters,
  ...accountRouters,
  ...QuestionnireRouters,
]

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

export default router;
