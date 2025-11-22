<!--
 * @Author: lmingul
 * @Date: 2025-11-21 17:49:19
 * @LastEditors: lmingul
 * @LastEditTime: 2025-11-22 20:33:35
 * @FilePath: \font--html-css\src\App.vue
 * @Description: 
-->
<template>
  <div id="app">
    <header style="padding:12px 20px; background:#fff; border-bottom:1px solid #ebeef5;">
      <router-link to="/" style="font-weight:700; color:#409EFF; text-decoration:none">组件库</router-link>
    </header>
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>