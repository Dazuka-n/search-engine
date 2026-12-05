class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(url, init) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || data?.error || `Request failed (${res.status})`;
    throw new ApiError(msg, res.status);
  }
  return data;
}

export const toolsApi = {
  search({ q, category, pricing, sort }) {
    const qs = new URLSearchParams({ q, category, pricing, sort });
    return request(`/api/search?${qs.toString()}`);
  },

  createTool(payload) {
    return request('/api/tools', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  deleteTool(id) {
    return request(`/api/tools/${id}`, {
      method: 'DELETE'
    });
  },

  submitSuggestion(payload) {
    return request('/api/suggestions', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }
};
