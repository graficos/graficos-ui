export interface FooterLink {
  label: string
  href: string
  external?: boolean
}

export interface FooterGroup {
  title: string
  links: FooterLink[]
}
