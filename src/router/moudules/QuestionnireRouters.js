export default [
  {
    path: "/editor",
    component: () => import("../../views/form/editor/index.vue"),
  },
  {
    path: "/preview",
    meta: { requireLogin: true },
    component: () => import("../../views/form/preview/index.vue"),
  },
  {
    path: "/resultAnalysis",
    name: "ResultAnalysis",
    component: () => import("../../views/form/result/ResultAnalysis.vue"),
  },
  {
    path: "/result",
    name: "Result",
    component: () => import("../../views/form/result/Result"),
  },
  {
    path: "/examResult",
    name: "ExamResult",
    component: () => import("../../views/form/result/ExamResult.vue")
  },
  {
    path: "/send",
    name: "Send",
    component: () => import("../../views/form/manage/Send.vue")
  }
];
