<template>
  <div>
    <h2>按钮（Button）示例</h2>

    <el-card class="example-card" shadow="always">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div class="demo-section">
        <el-button type="primary">主要按钮</el-button>
        <el-button>默认按钮</el-button>
        <el-button type="success">成功</el-button>
        <el-button type="warning">警告</el-button>
        <el-button type="danger">危险</el-button>
          </div>
          <el-button type="text" @click="showNotes = true">实现说明</el-button>
        </div>
    </el-card>

    <el-dialog title="实现说明 - ButtonDemo" :visible.sync="showNotes" width="600px">
      <div>
        <p><strong>文件：</strong> src/components/examples/ButtonDemo.vue</p>
        <p>该示例展示了 Element UI 的多种按钮类型，同时给出一个使用原生 HTML/CSS 实现的对照按钮，便于比较样式差异与实现方式。</p>
        <ul>
          <li>使用 Element 的 <code>el-button</code> 演示不同 type、plain、round、icon 等属性。</li>
          <li>原生按钮示例展示如何使用线性渐变、圆角和简单 hover 效果。</li>
          <li>适合深入研究的点：按钮样式层叠（Element 覆盖规则）、可访问性（键盘聚焦、aria 标签）以及按需加载 Element 的性能影响。</li>
        </ul>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="showNotes = false">关闭</el-button>
      </span>
    </el-dialog>

    <el-card class="example-card" shadow="always">
      <div class="demo-section">
        <el-button type="primary" plain>朴素</el-button>
        <el-button type="primary" round>圆角</el-button>
        <el-button type="primary" icon="el-icon-search">带图标</el-button>
      </div>
    </el-card>

    <el-card class="example-card" shadow="always">
      <h3>原生 HTML + CSS 自定义按钮</h3>
      <div class="demo-section">
        <button class="native-btn">自定义原生按钮</button>
        <button class="native-btn ghost">幽灵按钮</button>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'ButtonDemo',
  data() {
    return { showNotes: false }
  },
  methods: {}
}
</script>

<style scoped>
.example-card { margin-bottom: 16px }
.demo-section { display:flex; gap:12px; align-items:center; flex-wrap:wrap; padding:12px 0 }
.native-btn{ background: linear-gradient(90deg,#409EFF,#66b1ff); color:#fff; border:none; padding:8px 14px; border-radius:4px; cursor:pointer }
.native-btn.ghost{ background:transparent; color:#409EFF; border:1px solid #d0e6ff }
.native-btn:hover{ opacity:0.95 }
</style>
