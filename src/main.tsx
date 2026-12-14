import '@fontsource/anton/latin-400.css'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-thai'
import './style.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'

const root = document.getElementById('root')!
const app = <App lang={document.documentElement.lang === 'th' ? 'th' : 'en'} />
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
