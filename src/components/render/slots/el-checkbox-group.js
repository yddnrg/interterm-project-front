export default {
  options(h, conf, key, that) {
    const list = [];
    conf.__slot__.options.forEach((item) => {
      if (conf.__config__.optionType === "button") {
        list.push(
          <el-checkbox-button label={item.value}>
            {item.label}
          </el-checkbox-button>
        );
      } else {
        if (item.value == 0) {
          list.push(
            <div style="display: flex;align-items: center;">
              <el-checkbox label={item.value} border={conf.border}>
                {item.label}
              </el-checkbox>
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
            </div>
          );
        } else if (item.tot == 0) {
          list.push(
            <el-checkbox label={item.value} border={conf.border}>
              {item.label}
            </el-checkbox>
          );
        } else {
          list.push(
            <el-checkbox label={item.value} border={conf.border}>
              {item.label}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;总人数:{item.tot}&nbsp;&nbsp;&nbsp;剩余人数:{item.rest}
            </el-checkbox>
          );
        }
      }
    });
    return list;
  },
};
