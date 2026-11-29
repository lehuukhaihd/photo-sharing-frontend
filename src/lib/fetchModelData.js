/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
export const API_BASE_URL = (
	process.env.REACT_APP_API_BASE_URL || "http://localhost:8081"
).replace(/\/+$/, "");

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
