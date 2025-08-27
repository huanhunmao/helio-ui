<template>
  <div class="hl-table">
    <table role="grid">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key" :style="{ width: col.width }" @click="toggleSort(col)">
            <span>{{ col.title }}</span>
            <span v-if="col.sortable" class="hl-sort">{{ sortKey===col.key ? (sortOrder==='asc'?'↑':'↓') : '↕' }}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, idx) in sortedData" :key="idx">
          <td v-for="col in columns" :key="col.key">
            <slot :name="col.key" :row="row">{{ formatCell(row[col.key], col) }}</slot>
          </td>
        </tr>
        <tr v-if="!data || data.length===0">
          <td :colspan="columns.length" class="hl-empty">暂无数据</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  data: any[],
  columns: { key: string, title: string, width?: string, sortable?: boolean, formatter?: (v:any,row?:any)=>any }[]
}>()

const sortKey = ref<string>('')
const sortOrder = ref<'asc'|'desc'>('asc')
function toggleSort(col: any) {
  if (!col.sortable) return
  if (sortKey.value !== col.key) { sortKey.value = col.key; sortOrder.value = 'asc' }
  else { sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc' }
}
const sortedData = computed(() => {
  if (!sortKey.value) return props.data
  const arr = [...(props.data || [])]
  arr.sort((a,b) => {
    const x = a[sortKey.value], y = b[sortKey.value]
    if (x === y) return 0
    return (x > y ? 1 : -1) * (sortOrder.value === 'asc' ? 1 : -1)
  })
  return arr
})
function formatCell(v: any, col: any) { return col.formatter ? col.formatter(v) : String(v ?? '') }
</script>

<style scoped>
.hl-table { width: 100%; overflow: auto; border: 1px solid var(--hl-color-border); border-radius: var(--hl-radius-md); }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 10px; border-bottom: 1px solid var(--hl-color-border); text-align: left; }
thead th { background: rgba(0,0,0,.02); cursor: pointer; user-select: none; }
.hl-sort { margin-left: 6px; color: var(--hl-color-sub-text); }
.hl-empty { text-align: center; color: var(--hl-color-sub-text); }
</style>
