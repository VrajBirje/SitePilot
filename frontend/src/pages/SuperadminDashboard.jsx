import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllTenants } from '../services/api';
import { Building2, Users, Globe, HardDrive, Calendar, TrendingUp, Activity, AlertCircle, ArrowRight, ChevronRight, DollarSign, Zap, Shield } from 'lucide-react';

export default function SuperadminDashboard() {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    suspended: 0,
    trial: 0,
    totalStorage: 0,
    totalWebsites: 0,
    totalUsers: 0
  });

  useEffect(() => {
    async function load() {
      const res = await fetchAllTenants();
      if (res.error) {
        setError(res.error);
      } else {
        setTenants(res.tenants || []);
        
        // Calculate stats
        const active = res.tenants?.filter(t => t.status === 'active').length || 0;
        const suspended = res.tenants?.filter(t => t.status === 'suspended').length || 0;
        const trial = res.tenants?.filter(t => t.status === 'trial').length || 0;
        const totalStorage = res.tenants?.reduce((acc, t) => acc + (t.storageUsedMB || 0), 0) || 0;
        const totalWebsites = res.tenants?.reduce((acc, t) => acc + (t.stats?.websites || 0), 0) || 0;
        const totalUsers = res.tenants?.reduce((acc, t) => acc + (t.stats?.users || 0), 0) || 0;
        
        setStats({
          total: res.tenants?.length || 0,
          active,
          suspended,
          trial,
          totalStorage,
          totalWebsites,
          totalUsers
        });
      }
      setLoading(false);
    }
    load();
  }, []);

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
      <AlertCircle size={32} style={{ marginBottom: 16 }} />
      <p>{error}</p>
    </div>
  );

  const statCards = [
    { 
      icon: <Building2 size={18} />, 
      label: 'Total Tenants', 
      value: stats.total,
      change: '+2 this week',
      positive: true,
      color: '#8b5cf6',
      bgColor: 'rgba(139, 92, 246, 0.1)'
    },
    { 
      icon: <Activity size={18} />, 
      label: 'Active', 
      value: stats.active,
      change: `${((stats.active / stats.total) * 100).toFixed(1)}% of total`,
      positive: true,
      color: '#10b981',
      bgColor: 'rgba(16, 185, 129, 0.1)'
    },
    { 
      icon: <TrendingUp size={18} />, 
      label: 'Trial', 
      value: stats.trial,
      change: 'Converting soon',
      positive: true,
      color: '#f59e0b',
      bgColor: 'rgba(245, 158, 11, 0.1)'
    },
    { 
      icon: <Globe size={18} />, 
      label: 'Websites', 
      value: stats.totalWebsites,
      change: 'Across all tenants',
      positive: true,
      color: '#06b6d4',
      bgColor: 'rgba(6, 182, 212, 0.1)'
    },
    { 
      icon: <Users size={18} />, 
      label: 'Total Users', 
      value: stats.totalUsers,
      change: 'Team members',
      positive: true,
      color: '#ec4899',
      bgColor: 'rgba(236, 72, 153, 0.1)'
    },
    { 
      icon: <HardDrive size={18} />, 
      label: 'Storage Used', 
      value: `${(stats.totalStorage / 1024).toFixed(2)} GB`,
      change: 'Total across tenants',
      positive: true,
      color: '#8b5cf6',
      bgColor: 'rgba(139, 92, 246, 0.1)'
    }
  ];

  const recentActivity = tenants.slice(0, 5).map(t => ({
    icon: <Building2 size={14} />,
    action: t.status === 'active' ? 'Tenant active' : 'New tenant',
    target: t.name,
    time: new Date(t.createdAt).toLocaleDateString(),
    status: t.status
  }));

  return (
    <div className="animate-slide-up" style={{ padding: '24px 32px' }}>
      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ 
            width: 48, 
            height: 48, 
            background: 'rgba(139, 92, 246, 0.1)',
            borderRadius: 'var(--radius-hard)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24
          }}>
            <Shield size={24} color="#8b5cf6" />
          </div>
          <div>
            <h1 style={{ 
              fontSize: 32, 
              fontWeight: 800, 
              letterSpacing: '-0.03em', 
              textTransform: 'uppercase',
              marginBottom: 4 
            }}>
              Platform Overview
            </h1>
            <p className="mono" style={{ 
              color: 'var(--text-muted)', 
              fontSize: 13, 
              textTransform: 'uppercase' 
            }}>
              Superadmin Dashboard · Global tenant management
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 20,
        marginBottom: 40 
      }}>
        {statCards.map((s, i) => (
          <div 
            key={i} 
            className="card" 
            style={{ 
              animation: `slideUp 0.4s ease ${i * 0.05}s both`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: 160,
              padding: 24,
              borderRadius: 'var(--radius-subtle)',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-primary)',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 24px -8px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'flex-start' 
            }}>
              <div style={{ 
                width: 40, 
                height: 40, 
                background: s.bgColor,
                border: '1px solid var(--border-color)', 
                borderRadius: 'var(--radius-hard)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: s.color
              }}>
                {s.icon}
              </div>
              <div className="mono" style={{ 
                fontSize: 11, 
                color: s.positive ? 'var(--primary)' : 'var(--text-muted)',
                background: s.positive ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
                padding: '4px 8px',
                borderRadius: 'var(--radius-hard)'
              }}>
                {s.change}
              </div>
            </div>
            <div>
              <div className="mono" style={{ 
                fontSize: 36, 
                fontWeight: 700, 
                color: 'var(--text-high)', 
                lineHeight: 1, 
                marginBottom: 8 
              }}>
                {s.value}
              </div>
              <div style={{ 
                fontSize: 12, 
                fontWeight: 600, 
                color: 'var(--text-muted)', 
                textTransform: 'uppercase', 
                letterSpacing: '0.05em' 
              }}>
                {s.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '2fr 1fr',
        gap: 24 
      }}>
        {/* Recent Tenants */}
        <div className="card" style={{ 
          padding: 32, 
          borderRadius: 'var(--radius-subtle)',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: 24 
          }}>
            <h2 style={{ 
              fontSize: 16, 
              fontWeight: 700, 
              textTransform: 'uppercase', 
              letterSpacing: '0.05em',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}>
              <Calendar size={16} />
              Recent Tenants
            </h2>
            <Link 
              to="/superadmin/tenants" 
              className="btn btn-ghost btn-sm mono" 
              style={{ 
                fontSize: 11, 
                textTransform: 'uppercase', 
                display:'flex', 
                alignItems:'center', 
                gap:4 
              }}
            >
              View all <ArrowRight size={12} />
            </Link>
          </div>
          
          {tenants.length === 0 ? (
            <div style={{ 
              padding: 60, 
              textAlign: 'center', 
              border: '1px dashed var(--border-color)', 
              borderRadius: 'var(--radius-hard)' 
            }}>
              <Building2 size={32} style={{ marginBottom: 16, color: 'var(--text-muted)' }} />
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>No tenants yet</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>The platform is ready for new tenants</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {tenants.slice(0, 5).map((t, i) => (
                <Link 
                  key={t._id} 
                  to={`/superadmin/tenants/${t._id}`} 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between', 
                    padding: 16,
                    border: '1px solid var(--border-color)', 
                    borderRadius: 'var(--radius-hard)', 
                    textDecoration: 'none',
                    animation: `slideUp 0.4s ease ${i * 0.1}s both`,
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--text-muted)';
                    e.currentTarget.style.background = 'var(--bg-secondary)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ 
                      width: 40, 
                      height: 40, 
                      background: t.logo ? 'transparent' : 'var(--bg-primary)',
                      border: '1px solid var(--border-color)', 
                      borderRadius: 'var(--radius-hard)',
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      fontSize: 20,
                      overflow: 'hidden'
                    }}>
                      {t.logo ? (
                        <img src={t.logo} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <Building2 size={20} style={{ color: 'var(--text-muted)' }} />
                      )}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-high)', marginBottom: 4 }}>
                        {t.name}
                      </div>
                      <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        {t.ownerUserId?.email || 'No owner'} · {t.stats?.websites || 0} websites
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span className="badge mono" style={{ 
                      textTransform: 'uppercase',
                      background: t.status === 'active' ? 'rgba(16, 185, 129, 0.1)' : 
                                 t.status === 'trial' ? 'rgba(245, 158, 11, 0.1)' : 
                                 'rgba(239, 68, 68, 0.1)',
                      color: t.status === 'active' ? '#10b981' : 
                             t.status === 'trial' ? '#f59e0b' : 
                             '#ef4444',
                      padding: '4px 8px',
                      borderRadius: 'var(--radius-hard)',
                      fontSize: 10
                    }}>
                      {t.status}
                    </span>
                    <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Activity & Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Activity Log */}
          <div className="card" style={{ 
            padding: 32, 
            borderRadius: 'var(--radius-subtle)',
            border: '1px solid var(--border-color)'
          }}>
            <h2 style={{ 
              fontSize: 16, 
              fontWeight: 700, 
              marginBottom: 24, 
              textTransform: 'uppercase', 
              letterSpacing: '0.05em',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}>
              <Activity size={16} />
              Recent Activity
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {recentActivity.map((act, i) => (
                <div 
                  key={i} 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'flex-start', 
                    gap: 16, 
                    padding: '16px 0', 
                    borderBottom: i < recentActivity.length - 1 ? '1px solid var(--border-color)' : 'none' 
                  }}
                >
                  <div style={{ 
                    width: 32, 
                    height: 32, 
                    background: act.status === 'active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(139, 92, 246, 0.1)',
                    border: '1px solid var(--border-color)', 
                    borderRadius: 'var(--radius-hard)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    fontSize: 14,
                    flexShrink: 0,
                    color: act.status === 'active' ? '#10b981' : '#8b5cf6'
                  }}>
                    {act.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-high)', marginBottom: 4 }}>
                      {act.action}
                    </div>
                    <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      {act.target}
                    </div>
                  </div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    {act.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card" style={{ 
            padding: 32, 
            borderRadius: 'var(--radius-subtle)',
            border: '1px solid var(--border-color)'
          }}>
            <h2 style={{ 
              fontSize: 16, 
              fontWeight: 700, 
              marginBottom: 24, 
              textTransform: 'uppercase', 
              letterSpacing: '0.05em' 
            }}>
              Quick Actions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Link 
                to="/superadmin/tenants" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 12, 
                  padding: 12,
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-hard)',
                  textDecoration: 'none',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--text-muted)';
                  e.currentTarget.style.background = 'var(--bg-secondary)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <Building2 size={16} />
                <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>Manage All Tenants</span>
                <ArrowRight size={12} />
              </Link>
              <Link 
                to="/superadmin/billing" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 12, 
                  padding: 12,
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-hard)',
                  textDecoration: 'none',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--text-muted)';
                  e.currentTarget.style.background = 'var(--bg-secondary)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <DollarSign size={16} />
                <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>Billing Overview</span>
                <ArrowRight size={12} />
              </Link>
              <Link 
                to="/superadmin/analytics" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 12, 
                  padding: 12,
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-hard)',
                  textDecoration: 'none',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--text-muted)';
                  e.currentTarget.style.background = 'var(--bg-secondary)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <TrendingUp size={16} />
                <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>Platform Analytics</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}