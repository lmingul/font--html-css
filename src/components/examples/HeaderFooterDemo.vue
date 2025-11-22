<template>
  <div>
    <h2>头部 / 页脚 布局（Header & Footer）示例</h2>

    <el-card class="example-card" shadow="always">
      <div class="site">
        <header class="site-header">
          <div class="brand">MySite</div>
          <nav class="site-nav">
            <a href="#">首页</a>
            <a href="#">组件</a>
            <a href="#">文档</a>
          </nav>
        </header>

        <main class="site-main">
          <div class="container">
            <h3>可伸缩的主区域</h3>
            <p>这是一个使用纯 HTML/CSS 构建的响应式主区域示例。宽屏为多列，窄屏自动堆叠。</p>
            <div class="row">
              <section class="col">文章区域</section>
              <aside class="col aside">侧边栏</aside>
            </div>
          </div>
        </main>

        <footer class="site-footer">
          <div class="container">© 2025 MySite - 使用原生 CSS 构建的响应式页脚</div>
        </footer>
      </div>
    </el-card>
    <div style="margin-top:8px; text-align:right">
      <el-button type="text" @click="showNotes = true">实现说明</el-button>
    </div>

    <el-dialog title="实现说明 - HeaderFooterDemo" :visible.sync="showNotes" width="600px">
      <div>
        <p><strong>文件：</strong> src/components/examples/HeaderFooterDemo.vue</p>
        <p>演示了一个语义化的页头 / 主体 / 页脚布局，主区域与侧边栏在窄屏下会自动堆叠，适合研究响应式布局和语义化 HTML。</p>
        <ul>
          <li>关注点：可访问性（导航的键盘可达性）、布局的可扩展性以及在复杂页面中的容器宽度策略。</li>
        </ul>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="showNotes = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default { name: 'HeaderFooterDemo', data() { return { showNotes: false } } }
</script>

<style scoped>
.example-card{ padding:0; margin-bottom:16px }
.site{ display:flex; flex-direction:column; min-height:360px }
.site-header{ display:flex; align-items:center; justify-content:space-between; padding:16px 20px; background:#fff }
.brand{ font-weight:700; color:#409EFF }
.site-nav a{ margin-left:12px; color:#606266 }
.site-main{ flex:1; background:#f7fafc; padding:24px }
.container{ max-width:1100px; margin:0 auto }
.row{ display:flex; gap:16px; margin-top:12px }
.col{ flex:2; background:#fff; padding:16px; border-radius:6px }
.aside{ flex:1 }
.site-footer{ background:#fff; padding:12px 20px; border-top:1px solid #ebeef5 }

@media (max-width:800px){
  .row{ flex-direction:column }
}
</style>
