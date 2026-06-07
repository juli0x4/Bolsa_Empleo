const API_BASE = '';

function buildHeaders(isJson = true) {
  const headers = {};
  const token = localStorage.getItem('token');
  if (isJson) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function handleResponse(response) {
  if (response.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : await response.text();
  if (!response.ok) {
    throw new Error(data?.message || data || 'Ocurrió un error en la petición.');
  }
  return data;
}

export const api = {
  get: async (url) => handleResponse(await fetch(`${API_BASE}${url}`, { headers: buildHeaders(false) })),
  post: async (url, body) => handleResponse(await fetch(`${API_BASE}${url}`, { method: 'POST', headers: buildHeaders(), body: JSON.stringify(body) })),
  put: async (url, body) => handleResponse(await fetch(`${API_BASE}${url}`, { method: 'PUT', headers: buildHeaders(), body: JSON.stringify(body) })),
  del: async (url) => handleResponse(await fetch(`${API_BASE}${url}`, { method: 'DELETE', headers: buildHeaders(false) })),
  postForm: async (url, formData) => handleResponse(await fetch(`${API_BASE}${url}`, { method: 'POST', headers: buildHeaders(false), body: formData })),
  downloadBlob: async (url) => {
    const response = await fetch(`${API_BASE}${url}`, { headers: buildHeaders(false) });
    if (!response.ok) {
      throw new Error('No fue posible descargar el archivo.');
    }
    return response.blob();
  }
};
