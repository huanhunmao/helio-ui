export type Rule = {
  required?: boolean
  message?: string
  validator?: (value: any) => boolean | string | Promise<boolean | string>
}
export type Rules = Record<string, Rule[]>
