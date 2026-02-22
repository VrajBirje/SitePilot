import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchTenantInfo, fetchTenantUsers, fetchTenantProjects } from '../services/api';
import {
  Building2, Users, Globe, HardDrive, Calendar, Mail, Phone,
  MapPin, User, Shield, Activity, ArrowLeft, Edit, Trash2,
  CheckCircle, XCircle, Clock, AlertTriangle, DollarSign,
  FileText, Cpu, Palette, Rocket, Settings, MoreVertical
} from 'lucide-react';

export default function SuperadminTenantDetail() {
  const { id } = useParams();
  const [tenant, setTenant] = useState(null);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    async function load() {
      try {
        const info = await fetchTenantInfo(id);
        const u = await fetchTenantUsers(id);
        const p = await fetchTenantProjects(id);
        if (info.error) throw new Error(info.error);
        setTenant(info.tenant);
        setUsers(u.users || []);
        setProjects(p.projects || []);
      } catch (err) {
        setError(err.message || 'Failed to load data');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'active': return <CheckCircle size={16} color="#10b981" />;
      case 'suspended': return <XCircle size={16} color="#ef4444" />;
      case 'trial': return <Clock size={16} color="#f59e0b" />;
      default: return <AlertTriangle size={16} color="#6b7280" />;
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

  if (!tenant) return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <Building2 size={48} style={{ marginBottom: 16, color: 'var(--text-muted)' }} />
      <h2>Tenant not found</h2>
    </div>
  );

  const statusStyle = getStatusColor(tenant.status);

  return (
    <div className="animate-slide-up" style={{ padding: '24px 32px' }}>
      {/* Header with Navigation */}
      <div style={{ marginBottom: 32 }}>
        <Link 
          to="/superadmin/tenants" 
          style={{ 
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: 'var(--text-muted)',
            textDecoration: 'none',
            fontSize: 13,
            marginBottom: 20
          }}
        >
          <ArrowLeft size={14} />
          <span className="mono">Back to Tenants</span>
        </Link>

        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start' 
        }}>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <div style={{ 
              width: 64, 
              height: 64, 
              background: tenant.logo ? 'transparent' : 'var(--bg-primary)',
              border: '1px solid var(--border-color)', 
              borderRadius: 'var(--radius-hard)',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontSize: 32,
              overflow: 'hidden'
            }}>
              {tenant.logo ? (
                <img src={tenant.logo} alt={tenant.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <Building2 size={32} style={{ color: 'var(--text-muted)' }} />
              )}
            </div>
            <div>
              <h1 style={{ 
                fontSize: 32, 
                fontWeight: 800, 
                letterSpacing: '-0.03em', 
                textTransform: 'uppercase',
                marginBottom: 8 
              }}>
                {tenant.name}
              </h1>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <span style={{ 
                  background: statusStyle.bg,
                  color: statusStyle.text,
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-hard)',
                  fontSize: 12,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  {getStatusIcon(tenant.status)}
                  {tenant.status}
                </span>
                <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  ID: {tenant._id}
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button 
              className="btn btn-ghost"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 8,
                padding: '10px 16px',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-hard)'
              }}
            >
              <Edit size={14} />
              <span className="mono" style={{ fontSize: 11 }}>Edit</span>
            </button>
            <button 
              className="btn btn-danger"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 8,
                padding: '10px 16px',
                background: 'rgba(239, 68, 68, 0.1)',
                color: '#ef4444',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                borderRadius: 'var(--radius-hard)'
              }}
            >
              <Trash2 size={14} />
              <span className="mono" style={{ fontSize: 11 }}>Archive</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 20,
        marginBottom: 32 
      }}>
        {[
          { icon: <Globe size={16} />, label: 'Websites', value: projects.length, color: '#8b5cf6' },
          { icon: <Users size={16} />, label: 'Team Members', value: users.length, color: '#10b981' },
          { icon: <HardDrive size={16} />, label: 'Storage', value: `${(tenant.storageUsedMB || 0).toFixed(1)} MB`, color: '#f59e0b' },
          { icon: <Calendar size={16} />, label: 'Created', value: new Date(tenant.createdAt).toLocaleDateString(), color: '#06b6d4' },
        ].map((stat, i) => (
          <div 
            key={i}
            className="card"
            style={{
              padding: 20,
              borderRadius: 'var(--radius-subtle)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              gap: 16
            }}
          >
            <div style={{
              width: 40,
              height: 40,
              background: `${stat.color}10`,
              borderRadius: 'var(--radius-hard)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: stat.color
            }}>
              {stat.icon}
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 4 }}>
                {stat.label}
              </div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ 
        display: 'flex', 
        gap: 4,
        borderBottom: '1px solid var(--border-color)',
        marginBottom: 32
      }}>
        {['overview', 'users', 'projects', 'billing', 'activity'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '12px 24px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab ? '2px solid #8b5cf6' : '2px solid transparent',
              color: activeTab === tab ? 'var(--text-high)' : 'var(--text-muted)',
              fontWeight: activeTab === tab ? 600 : 400,
              textTransform: 'uppercase',
              fontSize: 12,
              letterSpacing: '0.05em',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          {/* Left Column - Details */}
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
              Tenant Details
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Description</div>
                <div>{tenant.description || 'No description provided'}</div>
              </div>

              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 12 }}>Branding</div>
                <div style={{ display: 'flex', gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>Primary Color</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 24, height: 24, background: tenant.branding?.primaryColor || '#8b5cf6', borderRadius: 4 }} />
                      <span className="mono">{tenant.branding?.primaryColor || '#8b5cf6'}</span>
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>Font</div>
                    <div>{tenant.branding?.fontFamily || 'Inter'}</div>
                  </div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 12 }}>Business Info</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  {tenant.businessInfo?.phone && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Phone size={14} style={{ color: 'var(--text-muted)' }} />
                      <span>{tenant.businessInfo.phone}</span>
                    </div>
                  )}
                  {tenant.businessInfo?.email && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Mail size={14} style={{ color: 'var(--text-muted)' }} />
                      <span>{tenant.businessInfo.email}</span>
                    </div>
                  )}
                  {tenant.businessInfo?.address && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, gridColumn: 'span 2' }}>
                      <MapPin size={14} style={{ color: 'var(--text-muted)' }} />
                      <span>
                        {tenant.businessInfo.address.street}, 
                        {tenant.businessInfo.address.city}, 
                        {tenant.businessInfo.address.state} {tenant.businessInfo.address.zipCode}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Owner Info */}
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
              Owner
            </h2>
            
            {tenant.ownerUserId ? (
              <div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 16,
                  padding: 16,
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-hard)'
                }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    background: '#8b5cf6',
                    borderRadius: 'var(--radius-hard)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: 20,
                    fontWeight: 600
                  }}>
                    {tenant.ownerUserId.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{tenant.ownerUserId.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{tenant.ownerUserId.email}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ color: 'var(--text-muted)' }}>No owner assigned</div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'users' && (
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
              letterSpacing: '0.05em' 
            }}>
              Team Members ({users.length})
            </h2>
            <button className="btn btn-primary btn-sm" style={{ padding: '8px 16px' }}>
              Invite User
            </button>
          </div>

          {users.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center' }}>
              <Users size={32} style={{ marginBottom: 16, color: 'var(--text-muted)' }} />
              <p>No users found for this tenant</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {users.map((user, i) => (
                <div 
                  key={user._id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 16,
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-hard)',
                    animation: `slideUp 0.4s ease ${i * 0.05}s both`
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{
                      width: 40,
                      height: 40,
                      background: '#8b5cf6',
                      borderRadius: 'var(--radius-hard)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: 16,
                      fontWeight: 600
                    }}>
                      {user.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, marginBottom: 4 }}>{user.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user.email}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <span style={{
                      background: user.role === 'owner' ? 'rgba(139, 92, 246, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                      color: user.role === 'owner' ? '#8b5cf6' : '#10b981',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-hard)',
                      fontSize: 11,
                      fontWeight: 600,
                      textTransform: 'uppercase'
                    }}>
                      {user.role}
                    </span>
                    <button className="btn btn-ghost btn-sm">View</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'projects' && (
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
              letterSpacing: '0.05em' 
            }}>
              Websites ({projects.length})
            </h2>
          </div>

          {projects.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center' }}>
              <Globe size={32} style={{ marginBottom: 16, color: 'var(--text-muted)' }} />
              <p>No websites created yet</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
              {projects.map((project, i) => (
                <Link
                  key={project._id}
                  to={`/dashboard/websites/${project._id}`}
                  style={{
                    display: 'block',
                    padding: 20,
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-hard)',
                    textDecoration: 'none',
                    animation: `slideUp 0.4s ease ${i * 0.05}s both`,
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--text-muted)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                    <div style={{
                      width: 40,
                      height: 40,
                      background: project.settings?.favicon ? 'transparent' : 'var(--bg-primary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-hard)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {project.settings?.favicon ? (
                        <img src={project.settings.favicon} alt="" style={{ width: 24, height: 24 }} />
                      ) : (
                        <Globe size={20} style={{ color: 'var(--text-muted)' }} />
                      )}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, marginBottom: 4 }}>{project.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{project.pageCount || 0} pages</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="badge" style={{
                      background: project.status === 'published' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                      color: project.status === 'published' ? '#10b981' : '#f59e0b',
                      padding: '4px 8px',
                      borderRadius: 'var(--radius-hard)',
                      fontSize: 10,
                      textTransform: 'uppercase'
                    }}>
                      {project.status}
                    </span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      {project.domain?.subdomain || 'No domain'}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'billing' && (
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
            Subscription & Billing
          </h2>
          
          <div style={{ 
            background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
            padding: 32,
            borderRadius: 'var(--radius-subtle)',
            color: 'white',
            marginBottom: 24
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 4 }}>Current Plan</div>
                <div style={{ fontSize: 24, fontWeight: 700 }}>{tenant.planId?.name || 'Free'}</div>
              </div>
              <DollarSign size={32} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div>
                <div style={{ fontSize: 11, opacity: 0.8 }}>Price</div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>${tenant.planId?.priceMonthly || 0}/mo</div>
              </div>
              <div>
                <div style={{ fontSize: 11, opacity: 0.8 }}>Billing Cycle</div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>Monthly</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Plan Limits</h3>
            {[
              { label: 'Max Websites', value: tenant.planId?.limits?.maxWebsites || 1, used: projects.length },
              { label: 'Max Storage', value: `${tenant.planId?.limits?.maxStorageMB || 100} MB`, used: tenant.storageUsedMB || 0 },
              { label: 'Team Members', value: tenant.planId?.limits?.maxTeamMembers || 1, used: users.length },
            ].map((limit, i) => {
              const percentage = (limit.used / (typeof limit.value === 'number' ? limit.value : parseInt(limit.value))) * 100;
              return (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13 }}>
                    <span>{limit.label}</span>
                    <span className="mono">{limit.used} / {limit.value}</span>
                  </div>
                  <div style={{ 
                    height: 4, 
                    background: 'var(--bg-primary)', 
                    border: '1px solid var(--border-color)', 
                    borderRadius: 'var(--radius-hard)', 
                    overflow: 'hidden' 
                  }}>
                    <div style={{ 
                      height: '100%', 
                      background: percentage > 90 ? '#ef4444' : '#8b5cf6', 
                      width: `${Math.min(percentage, 100)}%` 
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'activity' && (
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
            Activity Log
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { action: 'Tenant created', user: 'System', time: new Date(tenant.createdAt).toLocaleString() },
              { action: 'User invited', user: tenant.ownerUserId?.email || 'Unknown', time: '2 days ago' },
              { action: 'Website deployed', user: tenant.ownerUserId?.email || 'Unknown', time: '3 days ago' },
            ].map((activity, i) => (
              <div 
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 0',
                  borderBottom: i < 2 ? '1px solid var(--border-color)' : 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Activity size={14} style={{ color: 'var(--text-muted)' }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{activity.action}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>by {activity.user}</div>
                  </div>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{activity.time}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}