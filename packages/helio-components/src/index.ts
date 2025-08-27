import type { App } from 'vue'
import './styles/index.css'
export * from './components/index'
export { createPermission } from './directives/permission'
export { useTheme } from './hooks/useTheme'
export { createI18n, useI18n } from './hooks/useI18n'

import HlButton from './components/Button.vue'
import HlInput from './components/Input.vue'
import HlDialog from './components/Dialog.vue'
import HlForm from './components/Form/Form.vue'
import HlFormItem from './components/Form/FormItem.vue'
import HlDataTable from './components/Table/DataTable.vue'
import HlPagination from './components/Pagination.vue'
import HlTabs from './components/Tabs.vue'
import HlTag from './components/Tag.vue'

const components = [HlButton, HlInput, HlDialog, HlForm, HlFormItem, HlDataTable, HlPagination, HlTabs, HlTag]

export default {
  install(app: App) {
    components.forEach(c => app.component((c as any).name || (c as any).__name || c.__file || 'HlComp', c as any))
  }
}
