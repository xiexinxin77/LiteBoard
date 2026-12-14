import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // import xxx from '@/api/board' 即 src/api/board
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  css: {
    preprocessorOptions: {
      less: {
        // 每个 <style lang="less"> 自动注入全局变量与 Mixin，组件里无需手动 @import
        // 注意：这里只能放变量/Mixin 这类“不产出 CSS”的内容，否则会在每个组件里重复输出
        additionalData: `@import "@/assets/styles/variables.less"; @import "@/assets/styles/mixins.less";`
      }
    }
  },
  server: {
    port: 5173,
    proxy: {
      // 开发环境把 /api 转发到后端，绕开浏览器跨域
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})
