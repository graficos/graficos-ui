export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export type SelectItem = string | SelectOption
