const API_BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "/api" : "http://127.0.0.1:4000/api");

const TOKEN_KEY = "marketplace_access_token";
const REFRESH_KEY = "marketplace_refresh_token";

export function getAccessToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function getRefreshToken() {
  return localStorage.getItem(REFRESH_KEY);
}

export function setTokens(tokens) {
  if (tokens?.accessToken) localStorage.setItem(TOKEN_KEY, tokens.accessToken);
  if (tokens?.refreshToken) localStorage.setItem(REFRESH_KEY, tokens.refreshToken);
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

async function readErrorMessage(response) {
  try {
    const errBody = await response.json();
    if (Array.isArray(errBody.message)) return errBody.message.join("; ");
    if (typeof errBody.message === "string") return errBody.message;
  } catch {
    /* ignore */
  }
  return `HTTP ${response.status}`;
}

async function request(path, options = {}) {
  const token = getAccessToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  if (options.headers) Object.assign(headers, options.headers);

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch (e) {
    const hint =
      e instanceof TypeError
        ? `Cannot reach API at ${API_BASE}. Start the backend (e.g. cd backend && nest start).`
        : String(e);
    throw new Error(hint);
  }

  if (response.status === 401 && getRefreshToken()) {
    const refreshed = await refreshSession();
    if (refreshed) {
      const retryToken = getAccessToken();
      let retry;
      try {
        retry = await fetch(`${API_BASE}${path}`, {
          ...options,
          headers: {
            ...headers,
            Authorization: `Bearer ${retryToken}`,
          },
        });
      } catch (e) {
        throw new Error(e instanceof TypeError ? `Cannot reach API at ${API_BASE}` : String(e));
      }
      if (!retry.ok) {
        throw new Error(await readErrorMessage(retry));
      }
      return retry.json();
    }
  }

  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }
  return response.json();
}

async function refreshSession() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;
  try {
    const response = await fetch(`${API_BASE}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    });
    if (!response.ok) return false;
    const tokens = await response.json();
    setTokens(tokens);
    return true;
  } catch {
    return false;
  }
}

export async function register(payload) {
  const tokens = await request("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  setTokens(tokens);
  return tokens;
}

export async function login(payload) {
  const tokens = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  setTokens(tokens);
  return tokens;
}

export async function logout() {
  const refreshToken = getRefreshToken();
  if (refreshToken) {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });
    } catch {
      /* ignore */
    }
  }
  clearSession();
}

export async function getMe() {
  return request("/auth/me");
}

export async function fetchMyStores() {
  return request("/stores/me");
}

export async function fetchProducts(params = {}) {
  const query = new URLSearchParams(params);
  return request(`/products?${query.toString()}`);
}

export async function fetchStores() {
  return request("/stores");
}

export async function createStore(payload) {
  return request("/stores", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function createProduct(payload) {
  return request("/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

