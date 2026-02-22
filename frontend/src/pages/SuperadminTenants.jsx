import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllTenants } from '../services/api';
import { 
  Building2, Search, Filter, ChevronDown, ArrowUpDown, 
  Eye, MoreVertical, CheckCircle, XCircle, Clock,
  Download, RefreshCw, Grid, List, ChevronRight
} from 'lucide-react';

export default function SuperadminTenants() {
  const [tenants, setTenants] = useState([]);
  const [filteredTenants, setFilteredTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  useEffect(() => {
    async function load() {
      const res = await fetchAllTenants();
      if (res.error) {
        setError(res.error);
      } else {
        setTenants(res.tenants || []);
        setFilteredTenants(res.tenants || []);
      }
      setLoading(false);
    }
    load();
  }, []);

  useEffect(() => {
    let filtered = [...tenants];
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(t => 
        t.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.ownerUserId?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.businessInfo?.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(t => t.status === statusFilter);
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      
      if (sortConfig.key === 'createdAt' || sortConfig.key === 'updatedAt') {
        aVal = new Date(aVal || 0).getTime();
        bVal = new Date(bVal || 0).getTime();
      }
      
      if (sortConfig.key === 'storageUsedMB') {
        aVal = a.storageUsedMB || 0;
        bVal = b.storageUsedMB || 0;
      }
      
      if (sortConfig.key === 'name') {
        aVal = a.name || '';
        bVal = b.name || '';
      }
      
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    
    setFilteredTenants(filtered);
  }, [tenants, searchTerm, statusFilter, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'active': return <CheckCircle size={14} color="#10b981" />;
      case 'suspended': return <XCircle size={14} color="#ef4444" />;
      case 'trial': return <Clock size={14} color="#f59e0b" />;
      default: return null;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return { bg: 'rgba(16, 185, 129, 0.1)', text: '#10b981' };
      case 'suspended': return { bg: 'rgba(239, 68, 68, 0.1)', text: '#ef4444' };
      case 'trial': return { bg: 'rgba(245, 158, 11, 0.1)', text: '#f59e0b' };
      default: return { bg: 'rgba(107, 114, 128, 0.1)', text: '#6b7280' };
    }
  };

  if (loading) return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '60vh' 
    }}>
      <div className="spinner" style={{ 
        width: 40, 
        height: 40, 
        border: '2px solid var(--border-color)',
        borderTopColor: 'var(--text-high)',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }} />
    </div>
  );

  if (error) return (
    <div style={{ 
      padding: 40, 
      color: '#ef4444',
      textAlign: 'center',
      background: 'rgba(239, 68, 68, 0.1)',
      borderRadius: 'var(--radius-subtle)',
      margin: 40
    }}>
      <XCircle size={32} style={{ marginBottom: 16 }} />
      <p>{error}</p>
    </div>
  );

  return (
    <div className="animate-slide-up" style={{ padding: '24px 32px' }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: 32 
      }}>
        <div>
          <h1 style={{ 
            fontSize: 28, 
            fontWeight: 800, 
            letterSpacing: '-0.03em', 
            textTransform: 'uppercase',
            marginBottom: 8 
          }}>
            Tenant Management
          </h1>
          <p className="mono" style={{ 
            color: 'var(--text-muted)', 
            fontSize: 13, 
            textTransform: 'uppercase' 
          }}>
            {filteredTenants.length} tenants · {tenants.filter(t => t.status === 'active').length} active
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: 12 }}>
          <button 
            className="btn btn-ghost btn-sm"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 8,
              padding: '8px 16px',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-hard)'
            }}
            onClick={() => window.location.reload()}
          >
            <RefreshCw size={14} />
            <span className="mono" style={{ fontSize: 11 }}>Refresh</span>
          </button>
          <button 
            className="btn btn-primary btn-sm"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 8,
              padding: '8px 16px',
              background: '#8b5cf6',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-hard)'
            }}
          >
            <Download size={14} />
            <span className="mono" style={{ fontSize: 11 }}>Export</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div style={{ 
        display: 'flex', 
        gap: 16, 
        marginBottom: 24,
        flexWrap: 'wrap'
      }}>
        {/* Search */}
        <div style={{ 
          flex: 1,
          minWidth: 300,
          position: 'relative'
        }}>
          <Search size={16} style={{ 
            position: 'absolute', 
            left: 12, 
            top: '50%', 
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)'
          }} />
          <input
            type="text"
            placeholder="Search tenants by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 12px 12px 40px',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-hard)',
              background: 'transparent',
              color: 'var(--text-high)',
              fontSize: 14
            }}
          />
        </div>

        {/* Status Filter */}
        <div style={{ position: 'relative', minWidth: 150 }}>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 36px 12px 16px',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-hard)',
              background: 'transparent',
              color: 'var(--text-high)',
              fontSize: 14,
              appearance: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="trial">Trial</option>
            <option value="suspended">Suspended</option>
            <option value="archived">Archived</option>
          </select>
          <ChevronDown size={16} style={{ 
            position: 'absolute', 
            right: 12, 
            top: '50%', 
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
            pointerEvents: 'none'
          }} />
        </div>

        {/* View Toggle */}
        <div style={{ 
          display: 'flex',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-hard)',
          overflow: 'hidden'
        }}>
          <button
            onClick={() => setViewMode('grid')}
            style={{
              padding: '12px 16px',
              background: viewMode === 'grid' ? 'var(--bg-secondary)' : 'transparent',
              border: 'none',
              borderRight: '1px solid var(--border-color)',
              cursor: 'pointer',
              color: viewMode === 'grid' ? 'var(--text-high)' : 'var(--text-muted)'
            }}
          >
            <Grid size={16} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            style={{
              padding: '12px 16px',
              background: viewMode === 'list' ? 'var(--bg-secondary)' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: viewMode === 'list' ? 'var(--text-high)' : 'var(--text-muted)'
            }}
          >
            <List size={16} />
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div style={{ 
        marginBottom: 20,
        fontSize: 13,
        color: 'var(--text-muted)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span>Showing {filteredTenants.length} of {tenants.length} tenants</span>
        <button 
          onClick={() => {
            setSearchTerm('');
            setStatusFilter('all');
          }}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--primary)',
            cursor: 'pointer',
            fontSize: 12,
            textDecoration: 'underline'
          }}
        >
          Clear filters
        </button>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 20 
        }}>
          {filteredTenants.map((t, i) => {
            const statusStyle = getStatusColor(t.status);
            return (
              <Link
                key={t._id}
                to={`/superadmin/tenants/${t._id}`}
                className="card"
                style={{
                  display: 'block',
                  padding: 24,
                  borderRadius: 'var(--radius-subtle)',
                  border: '1px solid var(--border-color)',
                  textDecoration: 'none',
                  animation: `slideUp 0.4s ease ${i * 0.05}s both`,
                  transition: 'all 0.2s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px -8px rgba(0,0,0,0.2)';
                  e.currentTarget.style.borderColor = 'var(--text-muted)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 16,
                  marginBottom: 20 
                }}>
                  <div style={{ 
                    width: 48, 
                    height: 48, 
                    background: t.logo ? 'transparent' : 'var(--bg-primary)',
                    border: '1px solid var(--border-color)', 
                    borderRadius: 'var(--radius-hard)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    fontSize: 24,
                    overflow: 'hidden'
                  }}>
                    {t.logo ? (
                      <img src={t.logo} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <Building2 size={24} style={{ color: 'var(--text-muted)' }} />
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ 
                      fontWeight: 700, 
                      fontSize: 16, 
                      color: 'var(--text-high)', 
                      marginBottom: 4 
                    }}>
                      {t.name}
                    </h3>
                    <p style={{ 
                      fontSize: 12, 
                      color: 'var(--text-muted)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {t.ownerUserId?.email || 'No owner'}
                    </p>
                  </div>
                </div>

                <div style={{ 
                  display: 'flex', 
                  flexWrap: 'wrap',
                  gap: 12,
                  marginBottom: 20
                }}>
                  <span style={{ 
                    background: statusStyle.bg,
                    color: statusStyle.text,
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-hard)',
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6
                  }}>
                    {getStatusIcon(t.status)}
                    {t.status}
                  </span>
                  <span style={{ 
                    background: 'rgba(139, 92, 246, 0.1)',
                    color: '#8b5cf6',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-hard)',
                    fontSize: 11,
                    fontWeight: 600
                  }}>
                    {t.planId?.name || 'No Plan'}
                  </span>
                </div>

                <div style={{ 
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 16,
                  marginBottom: 20,
                  padding: '16px 0',
                  borderTop: '1px solid var(--border-color)',
                  borderBottom: '1px solid var(--border-color)'
                }}>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Websites</div>
                    <div style={{ fontSize: 18, fontWeight: 700 }}>{t.stats?.websites || 0}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Users</div>
                    <div style={{ fontSize: 18, fontWeight: 700 }}>{t.stats?.users || 0}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Storage</div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{(t.storageUsedMB || 0).toFixed(1)} MB</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Created</div>
                    <div style={{ fontSize: 12 }}>{new Date(t.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>

                <div style={{ 
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    ID: {t._id.slice(-6)}
                  </span>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    color: 'var(--primary)',
                    fontSize: 12,
                    fontWeight: 500
                  }}>
                    View Details
                    <ChevronRight size={14} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="card" style={{ 
          borderRadius: 'var(--radius-subtle)',
          border: '1px solid var(--border-color)',
          overflow: 'hidden'
        }}>
          {/* Table Header */}
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr 1fr 80px',
            padding: '16px 24px',
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border-color)',
            fontSize: 12,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--text-muted)'
          }}>
            <div 
              style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
              onClick={() => handleSort('name')}
            >
              Tenant <ArrowUpDown size={12} />
            </div>
            <div>Owner</div>
            <div 
              style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
              onClick={() => handleSort('status')}
            >
              Status <ArrowUpDown size={12} />
            </div>
            <div>Plan</div>
            <div 
              style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
              onClick={() => handleSort('stats.websites')}
            >
              Websites <ArrowUpDown size={12} />
            </div>
            <div 
              style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
              onClick={() => handleSort('createdAt')}
            >
              Created <ArrowUpDown size={12} />
            </div>
            <div></div>
          </div>

          {/* Table Rows */}
          {filteredTenants.map((t, i) => {
            const statusStyle = getStatusColor(t.status);
            return (
              <Link
                key={t._id}
                to={`/superadmin/tenants/${t._id}`}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr 1fr 80px',
                  padding: '16px 24px',
                  borderBottom: i < filteredTenants.length - 1 ? '1px solid var(--border-color)' : 'none',
                  textDecoration: 'none',
                  color: 'inherit',
                  alignItems: 'center',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-secondary)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ fontWeight: 600 }}>{t.name}</div>
                <div style={{ fontSize: 13 }}>{t.ownerUserId?.email || '—'}</div>
                <div>
                  <span style={{ 
                    background: statusStyle.bg,
                    color: statusStyle.text,
                    padding: '4px 8px',
                    borderRadius: 'var(--radius-hard)',
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4
                  }}>
                    {getStatusIcon(t.status)}
                    {t.status}
                  </span>
                </div>
                <div style={{ fontSize: 13 }}>{t.planId?.name || 'Free'}</div>
                <div style={{ fontSize: 13 }}>{t.stats?.websites || 0}</div>
                <div style={{ fontSize: 13 }}>{new Date(t.createdAt).toLocaleDateString()}</div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <Eye size={16} style={{ color: 'var(--text-muted)' }} />
                </div>
              </Link>
            );
          })}

          {filteredTenants.length === 0 && (
            <div style={{ padding: 60, textAlign: 'center' }}>
              <Building2 size={32} style={{ marginBottom: 16, color: 'var(--text-muted)' }} />
              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>No tenants found</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Try adjusting your filters</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}