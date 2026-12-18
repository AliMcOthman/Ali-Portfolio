const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Shared headers
function getHeaders() {
    const token = localStorage.getItem('admin_token');

    return {
        Accept: 'application/json',
        ...(token && {
            Authorization: `Bearer ${token}`,
        }),
    };
}

// GET request
export async function apiGet(endpoint) {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'GET',
        headers: getHeaders(),
    });

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(
            result.message || `API request failed: ${response.status}`
        );

        error.status = response.status;
        error.errors = result.errors || {};

        throw error;
    }

    return result;
}

// POST request
export async function apiPost(endpoint, data) {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'POST',
        headers: {
            ...getHeaders(),
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(
            result.message || `API request failed: ${response.status}`
        );

        error.status = response.status;
        error.errors = result.errors || {};

        throw error;
    }

    return result;
}


// DELETE request
export async function apiDelete(endpoint) {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'DELETE',
        headers: getHeaders(),
    });

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(
            result.message || `API request failed: ${response.status}`
        );

        error.status = response.status;
        error.errors = result.errors || {};

        throw error;
    }

    return result;
}


// PUT request
export async function apiPut(endpoint, data) {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'PUT',
        headers: {
            ...getHeaders(),
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(
            result.message || `API request failed: ${response.status}`
        );

        error.status = response.status;
        error.errors = result.errors || {};

        throw error;
    }

    return result;
}



export async function apiUpload(endpoint, formData) {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'POST',
        headers: {
            Accept: 'application/json',
            ...getHeaders(),
        },
        body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || 'Image upload failed.'
        );
    }

    return result;
}


