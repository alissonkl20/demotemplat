/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_NAME: string
  readonly VITE_SITE_SHORT_NAME: string
  readonly VITE_SITE_OWNER: string
  readonly VITE_SITE_INITIALS: string
  readonly VITE_SITE_WORDMARK_LEAD: string
  readonly VITE_SITE_WORDMARK_ACCENT: string
  readonly VITE_SITE_NAV_LINE1: string
  readonly VITE_SITE_NAV_LINE2: string
  readonly VITE_SITE_TAGLINE: string
  readonly VITE_SITE_FOUNDED: string
  readonly VITE_SITE_CNPJ: string
  readonly VITE_SITE_STREET: string
  readonly VITE_SITE_NUMBER: string
  readonly VITE_SITE_NEIGHBORHOOD: string
  readonly VITE_SITE_NEARBY: string
  readonly VITE_SITE_CITY: string
  readonly VITE_SITE_STATE: string
  readonly VITE_SITE_ZIP: string
  readonly VITE_SITE_PHONE: string
  readonly VITE_SITE_PHONE_TEL: string
  readonly VITE_SITE_WHATSAPP: string
  readonly VITE_SITE_INSTAGRAM: string
  readonly VITE_SITE_INSTAGRAM_URL: string
  readonly VITE_SITE_MAP_EMBED: string
  readonly VITE_SITE_MAP_LAT: string
  readonly VITE_SITE_MAP_LNG: string
  readonly VITE_SITE_MAP_ZOOM: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
