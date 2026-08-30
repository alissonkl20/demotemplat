const env = import.meta.env

function value(key: keyof ImportMetaEnv, fallback: string) {
  const next = env[key]
  return next && next.length > 0 ? next : fallback
}

function optional(key: keyof ImportMetaEnv) {
  const next = env[key]
  return next && next.length > 0 ? next.trim() : ''
}

/** Dados de demonstração do template. Troque o `.env` para personalizar o site. */
export const site = {
  name: value('VITE_SITE_NAME', 'Nome Demo'),
  shortName: value('VITE_SITE_SHORT_NAME', 'Demo'),
  owner: value('VITE_SITE_OWNER', 'Demo'),
  initials: value('VITE_SITE_INITIALS', 'ND'),
  tagline: value('VITE_SITE_TAGLINE', 'comida com afeto'),
  description:
    'Comida caseira de verdade, preparada todos os dias com amor e ingredientes selecionados.',
  founded: Number(value('VITE_SITE_FOUNDED', '1998')),
  cnpj: value('VITE_SITE_CNPJ', '00.000.000/0001-00'),
  wordmark: {
    lead: value('VITE_SITE_WORDMARK_LEAD', 'Nome'),
    accent: value('VITE_SITE_WORDMARK_ACCENT', 'Demo'),
    navLine1: value('VITE_SITE_NAV_LINE1', 'Nome'),
    navLine2: value('VITE_SITE_NAV_LINE2', 'Demo'),
  },
  address: {
    street: value('VITE_SITE_STREET', 'Rua Demo'),
    number: value('VITE_SITE_NUMBER', '000'),
    neighborhood: value('VITE_SITE_NEIGHBORHOOD', 'Bairro Demo'),
    nearbyNeighborhood: value('VITE_SITE_NEARBY', 'Bairro Demo'),
    city: value('VITE_SITE_CITY', 'Cidade Demo'),
    state: value('VITE_SITE_STATE', 'XX'),
    zip: value('VITE_SITE_ZIP', '00000-000'),
  },
  phone: {
    display: value('VITE_SITE_PHONE', 'Número Demo'),
    tel: value('VITE_SITE_PHONE_TEL', '+5500000000000'),
    whatsapp: value('VITE_SITE_WHATSAPP', '5500000000000'),
  },
  instagram: {
    handle: value('VITE_SITE_INSTAGRAM', '@demo'),
    url: value('VITE_SITE_INSTAGRAM_URL', 'https://instagram.com/demo'),
  },
  map: {
    embed: optional('VITE_SITE_MAP_EMBED'),
    lat: optional('VITE_SITE_MAP_LAT'),
    lng: optional('VITE_SITE_MAP_LNG'),
    zoom: value('VITE_SITE_MAP_ZOOM', '16'),
  },
  hours: {
    weekdays: 'Seg a Sex · 10h–15h',
    saturday: 'Sáb · 10h–14h',
    sunday: 'Domingo · fechado',
  },
  deliveryNote: 'Entregamos em toda a região com taxa fixa super amigável.',
  rating: {
    score: '4.9 / 5',
    count: 237,
  },
}

export const pageTitle = `${site.name} — ${site.tagline}`

export function ownerFirstName() {
  return site.owner.split(' ')[0]
}

export function streetWithNumber() {
  return `${site.address.street}, ${site.address.number}`
}

export function cityState(separator = ' · ') {
  return `${site.address.city}${separator}${site.address.state}`
}

export function mapsQuery() {
  const { street, number, neighborhood, city, state } = site.address
  return `${street}, ${number}, ${neighborhood}, ${city}, ${state}`
}

export function telHref() {
  return `tel:${site.phone.tel}`
}

export function mapsHref() {
  if (site.map.lat && site.map.lng) {
    return `https://www.google.com/maps?q=${site.map.lat},${site.map.lng}`
  }

  return `https://maps.google.com/?q=${encodeURIComponent(mapsQuery())}`
}

function isSafeMapEmbed(url: string) {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname
    const allowed =
      host === 'www.google.com' ||
      host === 'www.google.com.br' ||
      host === 'maps.google.com' ||
      host === 'maps.google.com.br'

    return parsed.protocol === 'https:' && allowed && parsed.pathname.includes('/maps')
  } catch {
    return false
  }
}

export function mapsEmbedSrc() {
  if (site.map.embed && isSafeMapEmbed(site.map.embed)) {
    return site.map.embed
  }

  const zoom = site.map.zoom
  if (site.map.lat && site.map.lng) {
    return `https://maps.google.com/maps?q=${site.map.lat},${site.map.lng}&z=${zoom}&hl=pt-BR&output=embed`
  }

  return `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery())}&z=${zoom}&hl=pt-BR&output=embed`
}

export function instagramHref() {
  return site.instagram.url
}

export function whatsappHref(message: string) {
  return `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(message)}`
}
