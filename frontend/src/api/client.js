let rawUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").trim();
if (!rawUrl.startsWith("http://") && !rawUrl.startsWith("https://")) {
  rawUrl = "https://" + rawUrl;
}
rawUrl = rawUrl.replace(/\/+$/, "");
if (!rawUrl.endsWith("/api")) {
  rawUrl += "/api";
}
const BASE_URL = rawUrl;
const TRANSIENT_STATUSES = new Set([502, 503, 504]);
const WAIT_MS = 2000;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isNetworkError(err) {
  return (
    err?.name === "TypeError" &&
    /fetch|load failed|networkerror/i.test(err.message || "")
  );
}

async function waitForServer() {
  while (true) {
    await sleep(WAIT_MS);
    try {
      const res = await fetch(`${BASE_URL}/health`, { method: "GET" });
      if (res.ok) return;
    } catch {
    }
  }
}

async function request(path, options = {}) {
  const token = localStorage.getItem("agriai_token");
  const headers = {
    ...options.headers,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  while (true) {
    try {
      const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
      if (TRANSIENT_STATUSES.has(res.status)) {
        await waitForServer();
        continue;
      }
      if (!res.ok) {
        const err = await res.json().catch(() => ({
          error: `Server error (${res.status}). Please check backend connection.`,
        }));
        throw new Error(
          err.error || err.message || `Request failed with status ${res.status}`
        );
      }
      return res.json();
    } catch (err) {
      if (isNetworkError(err)) {
        await waitForServer();
        continue;
      }
      throw err;
    }
  }
}
export function getStoredUser() {
  try {
    const raw = localStorage.getItem("agriai_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
export const api = {
  register: (payload) =>
    request("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  login: (payload) =>
    request("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  detectDisease: (formData) =>
    request("/disease/predict", {
      method: "POST",
      body: formData,
    }),
  getDiseaseHistory: () => request("/disease/history"),
  predictYield: (payload) =>
    request("/yield/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  getWeatherAdvice: (lat, lon) =>
    request(`/weather/advice?lat=${lat}&lon=${lon}`),
  searchLocation: async (query) => {
    if (!query || query.trim().length < 2) return [];
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.trim())}&count=5&language=en&format=json`
      );
      if (!res.ok) return [];
      const data = await res.json();
      return (data.results || []).map((item) => ({
        name: item.name,
        country: item.country || "",
        admin1: item.admin1 || "",
        latitude: item.latitude,
        longitude: item.longitude,
        timezone: item.timezone,
      }));
    } catch (err) {
      console.warn("Geocoding lookup error:", err);
      return [];
    }
  },
  reverseGeocode: async (lat, lon) => {
    try {
      const res = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
      );
      if (res.ok) {
        const data = await res.json();
        const city = data.city || data.locality || data.principalSubdivision || "";
        const state = data.principalSubdivision && data.principalSubdivision !== city ? data.principalSubdivision : "";
        const country = data.countryName || "";
        const parts = [city, state, country].filter(Boolean);
        if (parts.length > 0) {
          return parts.join(", ");
        }
      }
    } catch (err) {
      console.warn("Primary reverse geocode failed:", err);
    }
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=12`
      );
      if (res.ok) {
        const data = await res.json();
        const addr = data.address || {};
        const place = addr.city || addr.town || addr.village || addr.suburb || addr.county || addr.state_district || "";
        const state = addr.state || "";
        const country = addr.country || "";
        const parts = [place, state, country].filter(Boolean);
        if (parts.length > 0) {
          return parts.join(", ");
        }
        if (data.display_name) {
          return data.display_name.split(",").slice(0, 3).join(", ").trim();
        }
      }
    } catch (err2) {
      console.warn("Secondary reverse geocode failed:", err2);
    }
    return `${Number(lat).toFixed(2)}°, ${Number(lon).toFixed(2)}°`;
  },
  sendChatMessage: (message, sessionId, lang) =>
    request("/chatbot/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, session_id: sessionId, lang }),
    }),
  getSoilRecommendation: (payload) =>
    request("/soil/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  getMarketCommodities: () =>
    request("/market/commodities"),
  getMarketMandis: (crop) =>
    request(`/market/mandis?crop=${encodeURIComponent(crop)}`),
  getMarketPrediction: (crop, mandi = "", period = 7) =>
    request(
      `/market/predict?crop=${encodeURIComponent(crop)}&mandi=${encodeURIComponent(mandi)}&period=${period}`
    ),
  recommendCrop: (payload) =>
    request("/crop/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  getCropHistory: () => request("/crop/history"),
  getPredictionHistory: (toolType) =>
    request("/predictions/history" + (toolType ? `?tool=${toolType}` : "")),
};
