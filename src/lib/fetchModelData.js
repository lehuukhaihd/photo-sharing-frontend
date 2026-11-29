/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
const API_BASE_URL = "http://localhost:8081";

async function fetchModel(endpoint, options = {}) {
	const url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : "/" + endpoint}`;
	const response = await fetch(url, options);
	if (!response.ok) {
		throw new Error(`HTTP ${response.status}`);
	}
	const data = await response.json();
	return data;
}

export default fetchModel;
