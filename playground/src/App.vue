<template>
  <div style="padding:24px">
    <h1>Helio UI Playground</h1>
    <p>
      <hl-button @click="toggleTheme">切换主题：{{ theme }}</hl-button>
      <hl-button type="danger" style="margin-left:8px" v-permission="['admin']">仅管理员可见</hl-button>
    </p>

    <section style="margin-top:16px">
      <h2>Button / Input</h2>
      <hl-button type="primary" @click="open=true">打开对话框</hl-button>
      <hl-input v-model="name" placeholder="请输入名称" clearable style="margin-left:8px;width:220px">
        <template #prefix>👤</template>
      </hl-input>
    </section>

    <section style="margin-top:16px">
      <h2>Form</h2>
      <hl-form :model="form" :rules="rules" @submit="onSubmit">
        <hl-form-item prop="title" label="标题">
          <hl-input v-model="form.title" placeholder="请输入"></hl-input>
        </hl-form-item>
        <hl-form-item prop="email" label="邮箱">
          <hl-input v-model="form.email" placeholder="name@example.com"></hl-input>
        </hl-form-item>
        <hl-button type="primary" @click="submit">提交</hl-button>
      </hl-form>
    </section>

    <section style="margin-top:16px">
      <h2>DataTable / Pagination</h2>
      <hl-data-table :columns="columns" :data="rows" />
      <hl-pagination v-model="page" :total="100" :pageSize="10" style="margin-top:8px" />
    </section>

    <hl-dialog v-model="open" title="示例对话框">
      <p>你好，{{ name || '游客' }}。</p>
      <template #footer>
        <hl-button type="secondary" @click="open=false">{{ t('close') }}</hl-button>
        <hl-button type="primary" @click="open=false" style="margin-left:8px">{{ t('confirm') }}</hl-button>
      </template>
    </hl-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Helio, { useTheme, createPermission, createI18n } from 'helio-ui'
import { zhCN, enUS } from '@helio/core'

const app = getCurrentInstance()!.appContext.app
// i18n
const i18n = createI18n({ 'zh-CN': zhCN, 'en-US': enUS }, 'zh-CN')
app.use(i18n)
const { t } = i18n

// permission
app.use(createPermission({ codes: ['admin'] }))
// components
app.use(Helio)
// theme
const { theme, setTheme } = useTheme()
function toggleTheme(){ setTheme(theme.value === 'light' ? 'dark' : 'light') }

const open = ref(false)
const name = ref('')
const form = ref({ title: '', email: '' })
const rules = {
  title: [{ required: true, message: '请填写标题' }],
  email: [{ validator: (v:string) => /.+@.+\..+/.test(v) || '请输入正确邮箱' }]
}

function submit(){ const el = document.querySelector('form') as HTMLFormElement; el?.dispatchEvent(new Event('submit')) }
function onSubmit(ok: boolean){ alert(ok ? '校验通过' : '校验失败') }

const columns = [
  { key: 'id', title: 'ID', width: '80px', sortable: true },
  { key: 'name', title: '名称', sortable: true },
  { key: 'score', title: '得分', sortable: true }
]
const rows = Array.from({length: 8}).map((_,i)=>({ id: i+1, name: '用户'+(i+1), score: Math.round(Math.random()*100) }))
const page = ref(1)
</script>
