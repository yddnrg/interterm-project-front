export default {
  options(h, conf, key, that) {
    const list = [];
    conf.__slot__.options.forEach((item) => {
      if (conf.__config__.optionType === "button") {
        list.push(
          <el-radio-button label={item.value}>{item.label}</el-radio-button>
        );
      } else {
        if (item.value == 0) {
          list.push(
            <el-radio label={item.value} border={conf.border}>
              {item.label}
              <input
                class="item-other-input"
                onInput={(event) => {
                  console.log(event);
                  that.$emit("otherChange", event.target.value, conf);
                }}
                onChange={(event) => {
                  that.$emit("otherChange", event.target.value, conf);
                }}
              />
            </el-radio>
          );
        } else if (item.tot == 0) {
          list.push(
            <el-radio label={item.value} border={conf.border}>
              {item.label}
            </el-radio>
          );
        } else {
          list.push(
            <el-radio label={item.value} border={conf.border}>
              {item.label}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;总人数:{item.tot}&nbsp;&nbsp;&nbsp;剩余人数:{item.rest}
            </el-radio>
          );
        }
      }
    });
    return list;
  },
};
