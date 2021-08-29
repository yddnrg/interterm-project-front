<template>
  <div class="index">
    <div class="indexMain">
      <div class="top">
        <div class="boxContent">制作你的专属问卷</div>
        <div data-v-39b96a3c="" id="back-box" class="back-box"></div>
      </div>

      <div class="medium">
        <span class="hello">Hello ，</span>
        <span class="tips">欢迎使用问卷星球！</span><br />
        <el-button type="primary" round @click="toManage">免费使用</el-button>
      </div>

      <div class="intro">
        <div class="en-title" data-aos="fade-down" data-aos-easing="linear" data-aos-duration="1000">OUR STRENGTHS</div>
        <el-row>
          <el-col :xs="24" :md="8" data-aos="fade-right">
            <div class="block1">
              <img src="../assets/indexImage/index-1.jpeg"/>
              <h1>多方式创建编辑文本</h1>
              <h4>你可以自由创建，或者使用我们提供的现有问卷模板</h4>
            </div>
          </el-col>
          <el-col :xs="24" :md="8" data-aos="fade-up">
            <div class="block2">
              <h1>简约实用的问卷平台</h1>
              <h4>画面简洁、功能实用，轻松开启创建之旅</h4>
              <img src="../assets/indexImage/index-2.png" />
            </div>
          </el-col>
          <el-col :xs="24" :md="8" data-aos="fade-left">
            <div class="block3">
              <img src="../assets/indexImage/index-3.jpg" />
              <h1>问卷数据可视化分析</h1>
              <h4>表格、饼状图、圆环图、条形图等多种数据可视化功能</h4><h4>任你挑选</h4>
            </div>
          </el-col>
        </el-row>
      </div>

      <div class="footer">
        <el-row class="footer-content">
          <el-col :xs="24" :md="6" data-aos="fade-right">
            <h3>关于我们</h3>
            <p>问卷星球是一款能够帮助你进行发布问卷、收集 <br/> 信息、分析数据的管理平台</p>
          </el-col>
          <el-col :xs="24" :md="6" data-aos="fade-right">
            <h3>制作团队</h3>
            <p>组长：任禹名</p>
            <p>前端：郑凯予 揭杨欣 奚望</p>
            <p>后端：张天羿 张纮溢</p>
          </el-col>
          <el-col :xs="24" :md="6" data-aos="fade-right">
            <h3>项目地址</h3>
            <p>Gitee</p>
          </el-col>
          <el-col :xs="24" :md="6" data-aos="fade-right">
            <h3>联系方式</h3>
            <p>904231270@qq.com</p>
          </el-col>
        </el-row>
        <div class="footer-copyright" data-aos="fade-down" data-aos-anchor-placement="top-bottom">
          <p>若有任何疑问或者建议，可通过如下邮箱联系制作人904231270@qq.com</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  mounted() {
    console.log("hello");
  },
  methods: {
    toManage() {
      if (this.$store.state.isLogin) {
        this.$router.push("/manage");
      } else {
        this.$alert("请先登录", "提示", {
          confirmButtonText: "确定",
        });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
#back-box {
  height: 450px;
  background: linear-gradient(-45deg, #64f7f7, #243cc5, #fa7e23, #eed564);
  animation: gradientBG 40s ease infinite;
  background-size: 400% 400%;
  /* position: relative; */
  z-index: 666;
  /* -webkit-clip-path: polygon(15% 100%, 0% 0%, 100% 0%); */
  -webkit-clip-path: ellipse(65% 100% at 50% 0%);
}

.boxContent {
  position: absolute;
  width: 98vw;
  margin-top: 180px;
  z-index: 667;
  text-align: center;
  color: white;
  font-size: 45px;
  font-weight: bold;
}

@keyframes gradientBG {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.index {
  margin: 10px 0 0 0;
  min-height: 680px;
}

.el-carousel__item h1 {
  font-size: 300%;
  text-align: center;
  padding-top: 100px;
}

.el-carousel__item h4 {
  text-align: center;
  padding-top: 20px;
}

.medium {
  margin: 0px 20px;
  text-align: center;
}

.hello {
  font-size: 45px;
  //font-weight: bold;
  color: hsl(220, 27%, 9%);
  line-height: 100px;
}

.tips {
  font-size: 25px;
  font-weight: lighter;
  color: #10141c;
  line-height: 100px;
  padding-left: 30px;
}

.medium .el-button {
  margin-top: 10px;
  font-size: large;
  width: 180px;
}

.intro {
  margin: 130px 0 130px 76px;
  text-align: center;
  width: 88%;
}
.en-title {
  width: 100%;
  white-space: nowrap;
  margin: 100px 0;
  background: linear-gradient(
      -32deg,
      rgba(32, 84, 241, 0.51) 0%,
      rgba(34, 78, 243, 0.51) 0%,
      rgba(56, 234, 255, 0.51) 100%
  );
  line-height: 7vw;
  font-size: 6vw;
  font-weight: bold;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.block1 {
  width: 100%;
  text-align: center;
}
.block1 img {
  width: 100%;
  margin-bottom: 80px;
}
.block2 {
  width: 100%;
  text-align: center;
}
.block2 img {
  width: 100%;
  height: 280px;
  margin-top: 110px;
  border: black 1px;
}
.block2 h1 {
  padding-top: 80px;
}
.block3 {
  width: 100%;
  text-align: center;
}
.block3 img {
  width: 100%;
  height: 318px;
  margin-bottom: 80px;
}

.footer {
  height: auto;
  background:
      linear-gradient( 163deg, rgba(32, 84, 241, 0.67), rgba(34, 78, 243, 0.67), rgba(56, 234, 255, 0.67));
  marginTop: 100px
}
.footer-content {
  padding: 24px 34px 36px 84px;
  color: #FFF;

  h3 {
    font-size: 20px;
    margin-bottom: 24px;
  }

  p {
    display: block;
    margin-bottom: 12px;
    font-size: 12px;
    font-weight: 400;
  }
}
.footer-copyright {
  padding-top: 80px;
  padding-bottom: 1px;
  text-align: center;
  color: #FFF;
  font-weight: 300;
}
</style>
