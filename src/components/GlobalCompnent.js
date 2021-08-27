import ImputMap from "./InputMap/index.vue";
function plugin(Vue) {
  if (plugin.installed) {
    return;
  }
  Vue.component("inputMap", ImputMap);
}
export default plugin;
