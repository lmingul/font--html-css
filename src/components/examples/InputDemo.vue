<template>
  <div>
    <h2>输入（Input / Form）示例</h2>

    <el-card class="example-card" shadow="always">
      <el-form :model="form" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="form.name" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="form.email" placeholder="请输入邮箱"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submit">提交</el-button>
          <el-button @click="reset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <div style="margin-top:8px; text-align:right">
      <el-button type="text" @click="showNotes = true">实现说明</el-button>
    </div>

    <el-dialog title="实现说明 - InputDemo" :visible.sync="showNotes" width="600px">
      <div>
        <p><strong>文件：</strong> src/components/examples/InputDemo.vue</p>
        <p>展示 Element 表单与一个原生表单的对照。适合研究表单验证、布局、以及如何在原生表单中实现响应式样式。</p>
        <ul>
          <li>Element 表单使用 <code>el-form</code> 便于校验和布局。</li>
          <li>原生表单示例展示了语义化标签与简单样式的组合。</li>
        </ul>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="showNotes = false">关闭</el-button>
      </span>
    </el-dialog>

    <el-card class="example-card" shadow="always">
      <h3>原生表单（响应式）</h3>
      <form class="native-form" @submit.prevent="onNativeSubmit">
        <label>用户名
          <input v-model="form2.name" placeholder="请输入用户名" />
        </label>
        <label>邮箱
          <input v-model="form2.email" placeholder="请输入邮箱" />
        </label>
        <div class="native-actions">
          <button type="submit" class="native-btn">提交</button>
          <button type="button" class="native-btn ghost" @click="resetNative">重置</button>
        </div>
      </form>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'InputDemo',
  data() { return { showNotes: false, form: { name: '', email: '' }, form2: { name: '', email: '' } } },
  methods: {
    submit() {
      this.$message({ message: `提交：${JSON.stringify(this.form)}`, type: 'success' })
    },
    reset() { this.form = { name: '', email: '' } },
    onNativeSubmit() { this.$message({ message: `原生提交：${JSON.stringify(this.form2)}`, type: 'info' }) },
    resetNative() { this.form2 = { name: '', email: '' } }
  }
}
</script>

<style scoped>
.example-card { margin-bottom: 16px; padding:12px }
.native-form{ display:flex; flex-direction:column; gap:10px; max-width:520px }
.native-form label{ display:flex; flex-direction:column; font-size:13px; color:#606266 }
.native-form input{ padding:8px 10px; border:1px solid #dcdfe6; border-radius:4px }
.native-actions{ display:flex; gap:12px; margin-top:6px }
.native-btn{ background: linear-gradient(90deg,#409EFF,#66b1ff); color:#fff; border:none; padding:8px 14px; border-radius:4px; cursor:pointer }
.native-btn.ghost{ background:transparent; color:#409EFF; border:1px solid #d0e6ff }
</style>
