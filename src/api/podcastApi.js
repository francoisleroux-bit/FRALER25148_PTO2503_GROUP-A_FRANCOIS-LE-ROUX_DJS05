const BASE_URL = "https://podcast-api.netlify.app";

const cache = new Map();

/**
 * Fetch JSON with caching.
 * @param {string} url
 * @returns {Promise<any>}
 */
async function fetchJson(url) {
  if (cache.has(url)) return cache.get(url);

  const promise = (async () => {
    const res = await fetch(url);
    if (!res.ok)
      throw new Error(`Request failed: ${res.status} ${res.statusText}`);
    return res.json();
  })();

  cache.set(url, promise);
  return promise;
}

export function getPreviews() {
  return fetchJson(`${BASE_URL}`);
}

export function getShowById(id) {
  return fetchJson(`${BASE_URL}/id/${id}`);
}

/**
 * Preload show data (for hover/focus).
 * @param {string} id
 */
export function preloadShowById(id) {
  fetchJson(`${BASE_URL}/id/${id}`).catch(() => {});
}
