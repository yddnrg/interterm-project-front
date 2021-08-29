<template>
  <div class="index">
    <div class="indexMain">
      <div class="top">
        <div class="boxContent">制作你的专属问卷</div>
        <div data-v-39b96a3c="" id="back-box" class="back-box"></div>

        <!-- <el-carousel :interval="4000" type="card" height="400px">
          <el-carousel-item>
            <div class="index1">
              <h1>多方式创建编辑文本</h1>
              <h4>你可以自由创建，或者使用我们提供的现有问卷模板</h4>
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="index2">
              <h1>简约实用的问卷平台</h1>
              <h4>画面简洁、功能实用，轻松开启创建之旅</h4>
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="index3">
              <h1>问卷数据可视化分析</h1>
              <h4>表格、饼状图、圆环图、条形图等多种数据可视化功能任你挑选</h4>
            </div>
          </el-carousel-item>
        </el-carousel> -->
      </div>

      <div class="medium">
        <span class="hello">Hello ，</span>
        <span class="tips">欢迎使用问卷星球！</span><br />
        <el-button type="primary" round @click="toManage">免费使用</el-button>
      </div>

      <div class="intro">
        <div class="index1">
          <h1>多方式创建编辑文本</h1>
          <h4>你可以自由创建，或者使用我们提供的现有问卷模板</h4>
        </div>
        <!-- <div class="index2">
          <h1>简约实用的问卷平台</h1>
          <h4>画面简洁、功能实用，轻松开启创建之旅</h4>
        </div>
        <div class="index3">
          <h1>问卷数据可视化分析</h1>
          <h4>表格、饼状图、圆环图、条形图等多种数据可视化功能任你挑选</h4>
        </div> -->
      </div>

      <div class="bottom">
        <p class="desc">
          若有任何疑问或者建议，可通过如下邮箱联系制作人904231270@qq.com
        </p>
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

<style>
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
  width: 99vw;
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
  margin-top: 10px;
  min-height: 680px;
}

/*.medium::before {*/
/*  background-size: cover;*/
/*  background: url("../assets/indexImage/index10.jpeg") no-repeat;*/
/*  content: "";*/
/*  width: 100%;*/
/*  height: 583px;*/
/*  top: 70px;*/
/*  left: 0;*/
/*  position: absolute;*/
/*  opacity: 0.8;*/

/*}*/

.index1 {
  mix-blend-mode: multiply;
}
.index2 {
  mix-blend-mode: multiply;
}
.index3 {
  mix-blend-mode: multiply;
}
.index1::before {
  content: "";
  background-size: 500px 300px;
  width: 100%;
  height: 400px;
  /* top: 0; */
  position: absolute;
  z-index: 667;
  opacity: 0.9;
  background: url("../assets/indexImage/index-2.jpeg");
}

.index2::before {
  content: "";
  background-size: 500px 300px;
  width: 100%;
  height: 400px;
  top: 0;
  position: absolute;
  z-index: -1;
  opacity: 0.9;
  background: url("../assets/indexImage/index-4.jpeg");
}

.index3::before {
  content: "";
  background-size: 500px 300px;
  width: 100%;
  height: 400px;
  top: 0;
  position: absolute;
  z-index: -1;
  opacity: 0.9;
  background: url("../assets/indexImage/index-3.jpg");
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

.title {
  font-size: 56px;
  font-weight: bold;
  line-height: 100px;
  padding-left: 15px;
  font-family: 幼圆;
}

.medium .el-button {
  margin-top: 10px;
  font-size: large;
  width: 180px;
}

.bottom {
  text-align: center;
  padding-top: 30px;
}

.desc {
  font-size: 14px;
  font-weight: 400;
  color: #c0c4cc;
  line-height: 18px;
}

.intro {
  margin-top: 50px;
}
</style>
