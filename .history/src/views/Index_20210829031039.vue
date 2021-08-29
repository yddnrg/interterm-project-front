<template>
  <div class="index">
    <div class="indexMain">
      <div class="top">
        <div class="boxContent">lalala</div>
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
  animation: gradientBG 30s ease infinite;
  background-size: 400% 400%;
  /* position: relative; */
  z-index: 666;
  -webkit-clip-path: polygon(
    98.66025% 45%,
    99.39693% 46.5798%,
    99.84808% 48.26352%,
    100% 50%,
    99.84808% 51.73648%,
    99.39693% 53.4202%,
    98.66025% 55%,
    78.66025% 89.64102%,
    77.66044% 91.06889%,
    76.42788% 92.30146%,
    75% 93.30127%,
    73.4202% 94.03794%,
    71.73648% 94.48909%,
    70% 94.64102%,
    30% 94.64102%,
    28.26352% 94.48909%,
    26.5798% 94.03794%,
    25% 93.30127%,
    23.57212% 92.30146%,
    22.33956% 91.06889%,
    21.33975% 89.64102%,
    1.33975% 55%,
    0.60307% 53.4202%,
    0.15192% 51.73648%,
    0% 50%,
    0.15192% 48.26352%,
    0.60307% 46.5798%,
    1.33975% 45%,
    21.33975% 10.35898%,
    22.33956% 8.93111%,
    23.57212% 7.69854%,
    25% 6.69873%,
    26.5798% 5.96206%,
    28.26352% 5.51091%,
    30% 5.35898%,
    70% 5.35898%,
    71.73648% 5.51091%,
    73.4202% 5.96206%,
    75% 6.69873%,
    76.42788% 7.69854%,
    77.66044% 8.93111%,
    78.66025% 10.35898%
  );
}

.boxContent {
  position: absolute;
  z-index: 667;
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
  top: 0;
  position: absolute;
  z-index: -1;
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
  font-size: 60px;
  font-weight: bold;
  color: hsl(220, 27%, 9%);
  line-height: 100px;
}

.tips {
  font-size: 28px;
  font-weight: bold;
  color: #10141c;
  line-height: 100px;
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
</style>
