<template>
  <div>
    <h2>响应式卡片网格（Grid）示例</h2>

    <el-card class="example-card" shadow="always">
      <div class="grid-wrapper">
        <div class="card" v-for="n in 8" :key="n">
          <div class="thumb"></div>
          <div class="meta">
            <h3>卡片标题 {{ n }}</h3>
            <p>这是一段示例说明，用于展示响应式网格的排版效果。</p>
            <div class="actions">
              <el-button size="mini" type="primary">查看</el-button>
              <el-button size="mini">更多</el-button>
            </div>
          </div>
        </div>
      </div>
    </el-card>
    <div style="margin-top:8px; text-align:right">
      <el-button type="text" @click="showNotes = true">实现说明</el-button>
    </div>

    <el-dialog title="实现说明 - GridDemo" :visible.sync="showNotes" width="600px">
      <div>
        <p><strong>文件：</strong> src/components/examples/GridDemo.vue</p>
        <p>该示例使用 CSS Grid 实现响应式卡片布局。适合研究网格断点、minmax 与 auto-fill 行为。</p>
        <ul>
          <li>通过 <code>grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))</code> 实现自动填充与自适应列宽。</li>
          <li>可进一步扩展为图片懒加载、占位层与骨架屏。</li>
        </ul>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="showNotes = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default { name: 'GridDemo', data() { return { showNotes: false } } }
</script>

<style scoped>
.example-card{ margin-bottom:16px }
.grid-wrapper{ display:grid; grid-template-columns: repeat(auto-fill, minmax(220px,1fr)); gap:16px }
.card{ background:#fff; border-radius:6px; overflow:hidden; box-shadow:0 1px 3px rgba(0,0,0,0.05); display:flex; flex-direction:column }
.thumb{ height:120px; background:linear-gradient(90deg,#f0f2f5,#e6f7ff); }
.meta{ padding:12px; display:flex; flex-direction:column; gap:8px; flex:1 }
.meta h3{ margin:0; font-size:15px }
.meta p{ margin:0; color:#909399; font-size:13px }
.actions{ margin-top:auto; display:flex; gap:8px }

@media (max-width:600px){
  .thumb{ height:90px }
}
</style>
