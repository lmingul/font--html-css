/*
 * @Author: lmingul
 * @Date: 2025-11-22 19:27:48
 * @LastEditors: lmingul
 * @LastEditTime: 2025-11-23 00:28:43
 * @FilePath: \font--html-css\src\Router\index.js
 * @Description:
 */
import Vue from "vue";
import Router from "vue-router";
import Home from "@/views/Home.vue";
import ButtonDemo from "@/components/examples/ButtonDemo.vue";
import InputDemo from "@/components/examples/InputDemo.vue";
import GridDemo from "@/components/examples/GridDemo.vue";
import HeaderFooterDemo from "@/components/examples/HeaderFooterDemo.vue";

Vue.use(Router);

export default new Router({
  mode: "history",
  routes: [
    {
      path: "/",
      component: Home,
      redirect: "/button",
      children: [
        {
          path: "button",
          name: "ButtonDemo",
          component: ButtonDemo,
          meta: { title: "按钮" },
        },
        {
          path: "input",
          name: "InputDemo",
          component: InputDemo,
          meta: { title: "输入" },
        },
        {
          path: "grid",
          name: "GridDemo",
          component: GridDemo,
          meta: { title: "响应式卡片" },
        },
        {
          path: "layout",
          name: "HeaderFooterDemo",
          component: HeaderFooterDemo,
          meta: { title: "页面布局" },
        },
      ],
    },
  ],
});
