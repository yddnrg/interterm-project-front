<template>
  <div class="index">
    <div class="indexPage"></div>
    <div class="indexMain">
      index
    </div>
  </div>
</template>

<script>
export default {};
</script>

<style>
.index {
  width: 99vw;
}
.indexPage {
  color: #fff;
  position: absolute;
  top: -100vh;
  left: -100px;
  width: 150vw;
  height: 150vh;
  border-radius: 0 280px;
  -webkit-transform: rotate(-22deg);
  transform: rotate(-22deg);
  background: linear-gradient(60deg, #1e53f4, #1e53f4, #30cffd, #30cffd, #30cffd);
}
</style>
