import { useComplaints } from '../hooks/useComplaints';
import ComplaintsFilter from '../components/ComplaintsFilter';
import ComplaintsTable from '../components/ComplaintsTable';
import AIAnalysisPanel from '../components/AIAnalysisPanel';
import Pagination from '../components/Pagination';
import StatsCards from '../components/StatsCards';

const ComplaintsPage = () => {
  const {
    complaints, pagination, filters, loading, error,
    selectedComplaint, stats, selectComplaint, updateStatus,
    deleteComplaint, updateFilters, setPage,
  } = useComplaints();

  return (
    <div style={{
      minHeight: '100vh',
      background: '#080d18',
      fontFamily: "'IBM Plex Sans', sans-serif",
      padding: '28px 32px 48px',
    }}>
      {/* Stats */}
      <StatsCards stats={stats} />

      {/* Error */}
      {error && (
        <div style={{
          margin: '0 0 16px',
          background: 'rgba(239,68,68,0.10)',
          border: '1px solid rgba(239,68,68,0.3)',
          borderRadius: 10, padding: 12,
          color: '#fca5a5', fontSize: 13,
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* Main content */}
      <div style={{ marginTop: 20, display: 'flex', gap: 20 }}>
        {/* Table panel */}
        <div style={{
          flex: 1,
          background: '#0f1729',
          borderRadius: 16,
          border: '1px solid #1c2e4a',
          overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
        }}>
          <ComplaintsFilter filters={filters} onFilterChange={updateFilters} />
          <ComplaintsTable
            complaints={complaints}
            loading={loading}
            selectedId={selectedComplaint?.id}
            onSelect={selectComplaint}
            onStatusChange={updateStatus}
            onDelete={deleteComplaint}
          />
          <Pagination pagination={pagination} onPageChange={setPage} />
        </div>

        {/* AI Analysis sidebar */}
        <div style={{
          width: 300, flexShrink: 0,
          background: '#0f1729',
          borderRadius: 16,
          border: '1px solid #1c2e4a',
          overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
          maxHeight: 620, overflowY: 'auto',
        }}>
          <AIAnalysisPanel complaint={selectedComplaint} />
        </div>
      </div>
    </div>
  );
};

export default ComplaintsPage;
