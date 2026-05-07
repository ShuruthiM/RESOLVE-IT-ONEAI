const BASE_URL = "http://localhost:5000/api/complaints-text";

export const complaintsApi = {

  getAll: async (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => { if (v) query.append(k, v); });

    const res = await fetch(`${BASE_URL}?${query}`); // ✅ FIXED
    if (!res.ok) throw new Error('Failed to fetch complaints');
    return res.json();
  },

  getById: async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`); // ✅ FIXED
    if (!res.ok) throw new Error('Complaint not found');
    return res.json();
  },

  create: async (formData) => {
    const res = await fetch(`${BASE_URL}`, { // ✅ FIXED
      method: 'POST',
      body: formData,
    });
    if (!res.ok) throw new Error('Failed to create complaint');
    return res.json();
  },

  updateStatus: async (id, data) => {
    const res = await fetch(`${BASE_URL}/${id}`, { // ✅ FIXED
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update complaint');
    return res.json();
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' }); // ✅ FIXED
    if (!res.ok) throw new Error('Failed to delete complaint');
    return res.json();
  },

  getStats: async () => {
    const res = await fetch(`${BASE_URL}/stats`); // ✅ FIXED
    if (!res.ok) throw new Error('Failed to fetch stats');
    return res.json();
  },

};