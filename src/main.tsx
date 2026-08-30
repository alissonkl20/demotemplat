import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App.tsx'
import { pageTitle, site } from './data/site'
import './index.css'

document.title = pageTitle
document
  .querySelector('meta[name="description"]')
  ?.setAttribute(
    'content',
    `${site.description} ${site.address.city} — ${site.address.state}. WhatsApp ${site.phone.display}.`,
  )

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
