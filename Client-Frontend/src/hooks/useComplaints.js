// src/hooks/useComplaints.js
import { useState, useEffect, useCallback } from 'react';
import { complaintsApi } from '../services/complaintsApi';

export const useComplaints = (initialFilters = {}) => {
  const [complaints, setComplaints] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 10, totalPages: 1 });
  const [filters, setFilters] = useState({ status: '', type: '', urgency: '', search: '', page: 1, ...initialFilters });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [stats, setStats] = useState(null);

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await complaintsApi.getAll(filters);
      setComplaints(res.data || []);
      setPagination(res.pagination || {});
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await complaintsApi.getStats();
      setStats(res.data);
    } catch (err) {
      console.error('Stats fetch failed:', err);
    }
  }, []);

  useEffect(() => { fetchComplaints(); }, [fetchComplaints]);
  useEffect(() => { fetchStats(); }, [fetchStats]);

 const selectComplaint = useCallback(async (id) => {
  try {
    const res = await complaintsApi.getById(id);
    // Backend might return { data: {...} } OR just {...} directly
    setSelectedComplaint(res.data ?? res);  // ← THIS is the fix
  } catch (err) {
    console.error(err);
  }
}, []);

  const updateStatus = useCallback(async (id, data) => {
    await complaintsApi.updateStatus(id, data);
    await fetchComplaints();
    if (selectedComplaint?.id === id) await selectComplaint(id);
  }, [fetchComplaints, selectedComplaint, selectComplaint]);

  const deleteComplaint = useCallback(async (id) => {
    await complaintsApi.delete(id);
    setSelectedComplaint(null);
    await fetchComplaints();
    await fetchStats();
  }, [fetchComplaints, fetchStats]);

  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters, page: 1 }));
  }, []);

  const setPage = useCallback((page) => {
    setFilters(prev => ({ ...prev, page }));
  }, []);

  return {
    complaints, pagination, filters, loading, error,
    selectedComplaint, stats,
    selectComplaint, setSelectedComplaint,
    updateStatus, deleteComplaint,
    updateFilters, setPage,
    refetch: fetchComplaints,
  };
};
