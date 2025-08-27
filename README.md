# Helio UI — 企业级 Vue 3 组件库（原创）

Helio UI 是一个**面向企业级场景**的 Vue 3 组件库，强调：设计令牌（Design Tokens）+ 运行时主题切换、A11y、国际化、权限指令、Schema 表单、表格等。

## 特性
- 🎨 **设计令牌 + 主题系统**：CSS 变量驱动，支持暗黑/自定义品牌色；运行时切换。
- 🌍 **内置 i18n**：极简字典 + `useI18n` 组合式 API。
- ♿ **无障碍**：ARIA 属性、键盘可达、焦点管理（对话框）。
- 🔐 **权限指令**：`v-permission` 基于用户权限码/角色控制组件显示。
- 🧩 **核心组件**：Button、Input、Dialog、Form/FormItem、DataTable、Pagination、Tabs、Tag。
- 🧪 **可测试**：建议接入 Vitest + Playwright（示例留空位）。
- 📦 **按需引入**：同时提供全量安装插件与独立导出。

## 目录结构
- `packages/helio-core`：设计令牌、主题、i18n、工具。
- `packages/helio-components`：组件与指令。
- `playground`：本地开发示例站（Vite）。

## 快速开始（本地开发）
```bash
# 推荐 Node >= 18，包管理器任选（pnpm 更快）
pnpm i
# 启动示例站（playground 会通过别名直接引入本地源码）
pnpm --filter playground dev
```

## 构建组件库
```bash
pnpm --filter @helio/components build
# 产物位于 packages/helio-components/dist
```

## 在项目中使用（本地链路）
在实际项目的 Vite 配置中添加：
```ts
// vite.config.ts
import { fileURLToPath, URL } from 'node:url'
export default {
  resolve: {
    alias: {
      'helio-ui': fileURLToPath(new URL('./packages/helio-components/src', import.meta.url))
    }
  }
}
```

