import axios from 'axios';

// Membuat instance Axios dengan konfigurasi base URL dari .env
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── REQUEST INTERCEPTOR ────────────────────────────────────────────────────
// Dijalankan sebelum setiap request dikirim ke server
axiosInstance.interceptors.request.use(
  (config) => {
    console.log(
      `[REQUEST] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`,
      config.data ?? ''
    );
    return config;
  },
  (error) => {
    console.error('[REQUEST ERROR]', error);
    return Promise.reject(error);
  }
);

// ─── RESPONSE INTERCEPTOR ───────────────────────────────────────────────────
// Dijalankan setelah menerima response dari server
axiosInstance.interceptors.response.use(
  (response) => {
    console.log(
      `[RESPONSE] ${response.status} ${response.config.url}`,
      response.data
    );
    return response;
  },
  (error) => {
    // Tangani berbagai jenis error HTTP secara terpusat
    const status = error.response?.status;
    const message = error.response?.data?.message || error.message;

    if (status === 404) {
      console.error('[RESPONSE ERROR] 404 - Data tidak ditemukan:', message);
    } else if (status === 500) {
      console.error('[RESPONSE ERROR] 500 - Server Error:', message);
    } else {
      console.error(`[RESPONSE ERROR] ${status ?? 'Network Error'}:`, message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
