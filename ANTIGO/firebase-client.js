import { initializeApp } from 'firebase/app';
import { initializeAnalytics, isSupported, logEvent, setAnalyticsCollectionEnabled } from 'firebase/analytics';

const config = {
  apiKey: 'AIzaSyAqiWd1P-60Top80EKRRIjyIxf3R4T781A',
  authDomain: 'conecta-60-mais.firebaseapp.com',
  projectId: 'conecta-60-mais',
  storageBucket: 'conecta-60-mais.firebasestorage.app',
  messagingSenderId: '112503967995',
  appId: '1:112503967995:web:bf38896cdeb0c7cba9a05e',
  measurementId: 'G-4ZBT8YDK5J'
};

const app = initializeApp(config);
const consentKey = 'conecta60-analytics-consent';
const toggle = document.getElementById('analytics-consent');
const status = document.getElementById('analytics-status');
let analytics = null;
let revision = 0;

window.ConectaFirebase = { app };
window[`ga-disable-${config.measurementId}`] = true;

function saveConsent(allowed) {
  try { localStorage.setItem(consentKey, allowed ? 'yes' : 'no'); return true; } catch (error) { return false; }
}

async function setConsent(allowed) {
  const currentRevision = ++revision;
  window[`ga-disable-${config.measurementId}`] = !allowed;
  if (!allowed) {
    if (analytics) setAnalyticsCollectionEnabled(analytics, false);
    status.textContent = 'Estatísticas desativadas.';
    return;
  }
  if (!/^https?:$/.test(location.protocol)) {
    toggle.checked = false;
    window[`ga-disable-${config.measurementId}`] = true;
    saveConsent(false);
    status.textContent = 'Para usar estatísticas, abra o aplicativo pelo servidor local.';
    return;
  }
  status.textContent = 'Preparando as estatísticas...';
  try {
    const supported = await isSupported();
    if (currentRevision !== revision || !toggle.checked) return;
    if (!supported) throw new Error('unsupported');
    if (!analytics) analytics = initializeAnalytics(app, { config: { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false } });
    setAnalyticsCollectionEnabled(analytics, true);
    logEvent(analytics, 'app_open');
    status.textContent = 'Estatísticas ativadas neste navegador.';
  } catch (error) {
    if (currentRevision !== revision) return;
    toggle.checked = false;
    window[`ga-disable-${config.measurementId}`] = true;
    saveConsent(false);
    status.textContent = 'As estatísticas não estão disponíveis neste navegador.';
  }
}

try { toggle.checked = localStorage.getItem(consentKey) === 'yes'; } catch (error) { toggle.checked = false; }
toggle.addEventListener('change', () => {
  const saved = saveConsent(toggle.checked);
  setConsent(toggle.checked).then(() => {
    if (!saved) status.textContent += ' Sua escolha vale apenas nesta visita.';
  });
});
setConsent(toggle.checked);