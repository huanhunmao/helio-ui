import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // 直接指向本地源码，实时热更
      'helio-ui': resolve(__dirname, '../packages/helio-components/src')
    }
  },
  server: {
    port: 5173
  }
})
