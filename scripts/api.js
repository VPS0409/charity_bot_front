// scripts/api.js
const API_BASE_URL = 'http://localhost:5050';

async function fetchAPI(endpoint, method = 'GET', data = null) {
    console.log(`[API] Request: ${method} ${endpoint}`);
    
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
        console.log(`[API] Request body:`, data);
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        console.log(`[API] Response status: ${response.status}`);
        
        if (!response.ok) {
            const errorText = await response.answer_text();
            console.error(`[API] Error response: ${errorText}`);
            throw new Error(`API error: ${response.status} ${errorText}`);
        }

        const jsonResponse = await response.json();
        console.log(`[API] Response data:`, jsonResponse);
        return jsonResponse;
    } catch (error) {
        console.error('[API] Network error:', error);
        return { error: error.message };
    }
}