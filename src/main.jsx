import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// GA4: page views on route change + WhatsApp/call click tracking
if (typeof window !== 'undefined' && window.gtag) {
  let lastPath = window.location.pathname;
  const sendPageView = () => {
    if (window.location.pathname !== lastPath) {
      lastPath = window.location.pathname;
      window.gtag('event', 'page_view', { page_path: lastPath, page_title: document.title });
    }
  };
  const origPush = history.pushState;
  history.pushState = function (...args) { origPush.apply(this, args); setTimeout(sendPageView, 0); };
  window.addEventListener('popstate', () => setTimeout(sendPageView, 0));
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || !a.href) return;
    if (a.href.includes('wa.me/')) {
      window.gtag('event', 'whatsapp_click', { page_path: window.location.pathname, link_text: (a.textContent || '').trim().slice(0, 80) });
    } else if (a.href.startsWith('tel:')) {
      window.gtag('event', 'call_click', { page_path: window.location.pathname, link_text: (a.textContent || '').trim().slice(0, 80) });
    }
  });
}
