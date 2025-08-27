import type { Directive } from 'vue'

export interface PermissionOptions {
  codes?: string[]
  check?: (need: string|string[]) => boolean
}

let _options: PermissionOptions = {}

export const permission: Directive<HTMLElement, string|string[]> = {
  mounted(el, binding) {
    const need = binding.value
    const pass = _options.check
      ? _options.check(need)
      : Array.isArray(need)
        ? need.every(n => _options.codes?.includes(n))
        : _options.codes?.includes(need as string)
    if (!pass) {
      el.style.display = 'none'
    }
  }
}

export function createPermission(options: PermissionOptions) {
  _options = options
  return {
    install(app: any) {
      app.directive('permission', permission)
    }
  }
}
