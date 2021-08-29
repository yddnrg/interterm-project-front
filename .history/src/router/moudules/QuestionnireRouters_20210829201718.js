export default [
  {
    path: "/editor",
    name: "Editor",
    component: () => import("../../views/form/editor/index.vue"),
  },
  {
    path: "/preview",
    name: "Preview",
    component: () => import("../../views/form/preview/index.vue"),
  },
  {
    path: "/resultAnalysis",
    name: "ResultAnalysis",
    component: () => import("../../views/form/result/ResultAnalysis.vue"),
  },
  {
    path: "/write",
    name: "Write",
    component: () => import("../../views/form/write/index.vue"),
  },
  {
    path: "/result",
    name: "Result",
    component: () => import("../../views/form/result/Result.vue"),
  },
  {
    path: "/answerSheet",
    name: "AnswerSheet",
    component: () => import("../../views/form/result/AnswerSheet.vue"),
  },
  {
    path: "/examResult",
    name: "ExamResult",
    component: () => import("../../views/form/result/ExamResult.vue"),
  },
  {
    path: "/send",
    name: "Send",
    component: () => import("../../views/form/manage/Send.vue"),
  },
  {
    path: "/voteView",
    name: "VoteView",
    component: () => import("../../views/form/write/VoteView.vue"),
  },
];
