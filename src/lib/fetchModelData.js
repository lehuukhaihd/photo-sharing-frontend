/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
export function resolveApiBaseUrl(
	hostname,
	configuredApiBaseUrl = process.env.REACT_APP_API_BASE_URL,
) {
	const isLocalHost = ["localhost", "127.0.0.1"].includes(hostname);
	const defaultApiBaseUrl = isLocalHost
		? "http://localhost:8081"
		: "https://photo-sharing-backend-jo3g.onrender.com";

	const apiBaseUrl = isLocalHost
		? configuredApiBaseUrl || defaultApiBaseUrl
		: defaultApiBaseUrl;

	return apiBaseUrl.replace(/\/+$/, "");
}

export const API_BASE_URL = resolveApiBaseUrl(
	typeof window === "undefined" ? "" : window.location.hostname,
);

async function fetchModel(endpoint, options = {}) {
	const url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
	const response = await fetch(url, options);
	if (!response.ok) {
		throw new Error(`HTTP ${response.status}`);
	}
	const data = await response.json();
	return data;
}

export default fetchModel;
