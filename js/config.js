/**
 * E-ABSENSI RM MAKWO — Frontend Configuration
 *
 * Ganti YOUR_DEPLOYMENT_ID dengan GAS Web App deployment ID
 * Lihat: Google Apps Script Project → Deploy → New deployment
 */

const CONFIG = {
  // Backend REST API URL (dari GAS Web App deployment)
  // Contoh: https://script.google.com/macros/s/AKfycbxXXXXXXXXXXXXX/exec
  GAS_API_URL: 'https://script.google.com/macros/s/AKfycbyHBf89f5ZhV5akLWYjxhvqbVq9Z9pIjR2ddvdfD8-6710wxNiAq11gMlOw-pychFkN3A/exec',

  // Mode demo (untuk testing tanpa backend)
  USE_MOCK: false,

  // Versi aplikasi (untuk cache busting)
  APP_VERSION: '1.0.0',

  // Waktu cache (ms)
  CACHE_TTL: 300000, // 5 menit

  // Timeout API (ms)
  API_TIMEOUT: 45000, // 45 detik

  // Geofencing radius (meter)
  GEOFENCE_RADIUS: 50,

  // Auto-refresh monitoring (ms)
  MONITORING_REFRESH: 30000, // 30 detik

  // Toast notification duration (ms)
  TOAST_DURATION: 3000
};

// Update frontend URL untuk production
// Contoh untuk GitHub Pages: GAS_API_URL diisi dengan GAS Web App URL
// Contoh untuk Blogger: GAS_API_URL diisi dengan GAS Web App URL

// JANGAN lupa:
// 1. Deploy Kode.gs sebagai Web App (Execute as: Me, Anyone can access)
// 2. Copy deployment ID ke CONFIG.GAS_API_URL
// 3. Ganti YOUR_DEPLOYMENT_ID di atas
// 4. Test API call: curl 'GAS_API_URL' (harus return: {"ok":true,"data":{"versi":"1.0.0"}})
