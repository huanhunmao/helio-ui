export function required(msg = '必填项') {
  return (v: any) => (v === undefined || v === null || v === '' ? msg : true)
}
export function minLength(min: number, msg?: string) {
  return (v: any) => (typeof v === 'string' && v.length < min ? (msg || `至少 ${min} 个字符`) : true)
}
