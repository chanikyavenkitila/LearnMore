// Global API configuration for all user-facing pages
window.API_BASE = 'http://localhost:8082/api';

/**
 * Unified API fetch for user pages.
 * Supports both:
 *   apiFetch('/endpoint')              — simple GET (backward-compatible)
 *   apiFetch('GET', '/endpoint')       — explicit method
 *   apiFetch('POST', '/endpoint', {})  — with body
 */
window.apiFetch = async function(methodOrEndpoint, endpoint, body = null) {
    let method = 'GET';
    let url;

    // Handle both calling signatures
    if (endpoint === undefined) {
        // Old style: apiFetch('/endpoint')
        url = `${window.API_BASE}${methodOrEndpoint}`;
    } else {
        // New style: apiFetch('GET', '/endpoint', body)
        method = methodOrEndpoint;
        url = `${window.API_BASE}${endpoint}`;
    }

    const options = { method, headers: { 'Content-Type': 'application/json' } };
    if (body) options.body = JSON.stringify(body);

    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            const errText = await response.text();
            throw new Error(errText || `HTTP ${response.status}`);
        }
        if (response.status === 204 || response.headers.get('content-length') === '0') return null;
        return await response.json();
    } catch (error) {
        console.error(`API Error [${method}] ${url}:`, error);
        throw error; // Re-throw so callers can show proper error messages
    }
};
