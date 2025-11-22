<!--
 * @Author: lmingul
 * @Date: 2025-11-22 19:30:01
 * @LastEditors: lmingul
 * @LastEditTime: 2025-11-22 21:41:44
 * @FilePath: \font--html-css\src\views\Home.vue
 * @Description: 
-->
<template>
  <el-container style="height: 100vh">
    <el-aside
      width="240px"
      style="background: #fff; border-right: 1px solid #ebeef5"
    >
      <el-menu
        router
        :default-active="$route.path"
        class="el-menu-vertical-demo"
        background-color="#fff"
        text-color="#333"
        active-text-color="#409EFF"
      >
        <el-menu-item
          v-for="route in menuRoutes"
          :key="route.path"
          :index="route.path"
        >
          {{ route.title }}
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header
        style="
          background: #f5f7fa;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        "
      >
        <div style="font-size: 16px">示例展示</div>
        <div style="color: #909399; font-size: 13px">
          Element + 原生 HTML/CSS 示例库
        </div>
      </el-header>

      <el-main style="padding: 24px; overflow: auto; background: #f7f8fa">
        <!-- 默认展示区：当没有子路由时显示快速示例 -->
        <div v-if="$route.path === '/' || $route.path === ''" class="welcome">
          <el-row :gutter="20">
            <el-col :xs="24" :sm="12">
              <el-card shadow="hover">
                <h3>快速示例</h3>
                <p>这是一个快速展示区，用来展示组件库效果与原生实现对比。</p>
                <div
                  style="
                    margin-top: 12px;
                    display: flex;
                    gap: 12px;
                    flex-wrap: wrap;
                  "
                >
                  <el-button type="primary">Element 按钮</el-button>
                  <button class="native-btn">原生按钮</button>
                </div>
              </el-card>
            </el-col>

            <el-col :xs="24" :sm="12">
              <el-card shadow="hover">
                <h3>快速开始</h3>
                <pre class="code">
npm install
npm run serve</pre
                >
                <p style="margin-top: 8px">
                  点击左侧导航查看每个示例及其实现代码。
                </p>
              </el-card>
            </el-col>
          </el-row>
        </div>

        <!-- 路由展示区 -->
        <router-view v-else />
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
export default {
  name: "ComponentHome",
  computed: {
    menuRoutes() {
      const routes =
        (this.$router && this.$router.options && this.$router.options.routes) ||
        [];
      // find root route (path === '/') otherwise fallback to first route
      const root = routes.find((r) => r.path === "/") ||
        routes[0] || { children: [] };
      const children = root.children || [];
      return children.map((c) => {
        const path = c.path && c.path.startsWith("/") ? c.path : `/${c.path}`;
        const title = (c.meta && c.meta.title) || c.name || c.path;
        return { path, title };
      });
    },
  },
};
</script>

<style scoped>
.logo {
  letter-spacing: 1px;
}
.native-btn {
  background: linear-gradient(90deg, #409eff, #66b1ff);
  color: #fff;
  border: none;
  padding: 8px 14px;
  border-radius: 4px;
  cursor: pointer;
}
.code {
  background: #222;
  color: #fff;
  padding: 10px;
  border-radius: 6px;
  display: block;
  white-space: pre-wrap;
}

@media (max-width: 900px) {
  .el-aside {
    display: none;
  }
}
</style>
