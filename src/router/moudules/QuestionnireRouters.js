export default [
  {
    path: "/newQuestionnire",
    name: "newQuestionnire",
    component: () => import("../../views/newQuestionnire.vue"),
  },
  {
    path: "/manageQuestionnire",
    name: "manageQuestionnire",
    component: () => import("../../views/manageQuestionnire.vue"),
  },
  {
    path: "/resultAnalysis",
    name: "ResultAnalysis",
    component: () => import("../../views/ResultAnalysis"),
  },
  {
    path: "/result",
    name: "Result",
    component: () => import("../../views/Result"),
  }
];
