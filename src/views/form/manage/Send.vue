<template>
  <div>
    <el-container>
      <el-header class="head">
        <br />
        <el-row>
          <el-col :span="1">
            <el-button
              type="primary"
              icon="el-icon-arrow-left"
              @click="toManage"
              >返回</el-button
            >
          </el-col>
          <el-col :span="23"></el-col>
        </el-row>
        <el-row>
          <h1>问卷链接</h1>
        </el-row>
      </el-header>
      <el-main>
        <br /><br /><br />
        <el-row>
          <el-col :span="8" :offset="7">
            <el-input
              v-if="key"
              placeholder="尚未生成过链接"
              v-model="link"
              :disabled="true"
            ></el-input>
          </el-col>
          <el-col :span="7" :offset="2">
            <vue-qr
              ref="Qrcode"
              :size="100"
              :margin="3"
              :auto-color="true"
              :text="link"
            />
          </el-col>
        </el-row>
        <br />
        <el-row>
          <el-col :span="10" :offset="7">
            <el-button type="primary" @click="newLink"
              >生成/重置链接并发布</el-button
            >
            <el-button
              type="primary"
              v-clipboard:copy="link"
              v-clipboard:success="copyLink"
              v-clipboard:error="copyLinkError"
              >复制链接</el-button
            >
            <el-button v-if="status === 0" type="primary" @click="start"
              >发布</el-button
            >
            <el-button v-else type="primary" @click="stop">停止发布</el-button>
          </el-col>
          <el-col :span="5">
            <el-button v-if="key !== ''" type="primary" @click="downloadQr"
              >下载二维码</el-button
            >
          </el-col>
        </el-row>
      </el-main>
    </el-container>
  </div>
</template>
<script>
import VueQr from "vue-qr";
export default {
  name: "Send",
  props: {},
  components: {
    VueQr,
  },
  data() {
    return {
      qid: "",
      key: "",
      link: "",
      status: 0, //0为未发布，1为发布
    };
  },
  created() {
    this.qid = this.$route.query.qid;
    this.$axios
      .post("/api/getSecretKeyAndStatusByQuestionnaireID", {
        qid: this.qid,
      })
      .then((Response) => {
        console.log(Response);
        if (Response.data.status === 0) {
          console.log("key");
          this.key = Response.data.data.secretKey;
          this.status = Response.data.data.status;
          if (this.key == "") {
            this.$axios
              .post("/api/updateSecretKeyByQuestionnaireID", {
                qid: this.qid,
              })
              .then((Response) => {
                console.log(Response);
                if (Response.data.status === 0) {
                  this.key = Response.data.data.secretKey;
                  //本地
                  this.link = "http://localhost:8080/write?key=" + this.key;
                  //服务器
                  // this.link = "http://82.156.8.22/write?key=" + this.key;
                }
              })
              .catch((failResponse) => {
                console.log(failResponse);
              });
          }
          //本地
          this.link = "http://localhost:8080/write?key=" + this.key;
          //服务器
          // this.link = "http://82.156.8.22/write?key=" + this.key;
          this.start();
        }
      })
      .catch((failResponse) => {
        console.log(failResponse);
      });
  },
  methods: {
    //生成/重置链接并发布
    newLink() {
      //重置
      this.$axios
        .post("/api/updateSecretKeyByQuestionnaireID", {
          qid: this.qid,
        })
        .then((Response) => {
          console.log(Response);
          if (Response.data.status === 0) {
            this.key = Response.data.data.secretKey;
            //本地
            this.link = "http://localhost:8080/write?key=" + this.key;
            //服务器
            // this.link = "http://82.156.8.22/write?key=" + this.key;
          }
        })
        .catch((failResponse) => {
          console.log(failResponse);
        });
      //发布问卷
      this.$axios
        .post("/api/startQuestionnaire", {
          qid: parseInt(this.qid),
        })
        .then((Response) => {
          console.log(Response);
          if (Response.data.status === 0) {
            console.log(response.data);
            this.status = 1;
          }
        })
        .catch((failResponse) => {
          console.log(failResponse);
        });
      
    },
    //复制链接
    copyLink: function(e) {
      console.log("");
      this.$message.success("复制成功");
    },
    copyLinkError: function(e) {
      this.$message.console.error("复制失败");
    },
    //发布/停止发布
    start() {
      this.$axios
        .post("/api/startQuestionnaire", {
          qid: parseInt(this.qid),
        })
        .then((Response) => {
          console.log(Response);
          if (Response.data.status === 0) {
            console.log(Response.data);
          }
          this.status = 1;
        })
        .catch((failResponse) => {
          console.log(failResponse);
        });
    },
    stop() {
      this.$axios
        .post("/api/closeQuestionnaire", {
          qid: parseInt(this.qid),
        })
        .then((Response) => {
          console.log(Response);
          if (Response.data.status === 0) {
            console.log(Response.data);
          }
          this.status = 0;
        })
        .catch((failResponse) => {
          console.log(failResponse);
        });
    },
    //下载二维码
    downloadQr() {
      const iconUrl = this.$refs.Qrcode.$el.src;
      let a = document.createElement("a");
      let event = new MouseEvent("click");
      a.download = "二维码";
      a.href = iconUrl;
      a.dispatchEvent(event);
    },
    toManage() {
      window.location.assign("/manage");
    },
  },
};
</script>

<style>
.head {
  text-align: center;
}
</style>
