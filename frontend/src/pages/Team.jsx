import { useState, useEffect } from 'react';
import { fetchCurrentUser } from '../services/api';

const ROLE_PERMISSIONS = {
    owner: ['manage_billing', 'manage_plan', 'delete_tenant', 'manage_team', 'invite_users', 'manage_domains', 'manage_settings', 'publish_website', 'deploy_website', 'create_website', 'delete_website', 'edit_content', 'create_page', 'edit_branding', 'use_ai', 'view_analytics', 'view_deployments', 'view_versions', 'manage_seo'],
    admin: ['manage_team', 'invite_users', 'manage_domains', 'manage_settings', 'publish_website', 'deploy_website', 'create_website', 'delete_website', 'edit_content', 'create_page', 'delete_page', 'edit_branding', 'use_ai', 'view_analytics', 'view_deployments', 'view_versions', 'manage_seo'],
    editor: ['edit_content', 'create_page', 'edit_branding', 'use_ai', 'view_analytics', 'view_versions', 'manage_seo'],
    developer: ['deploy_website', 'use_ai', 'view_deployments', 'view_versions'],
};

const ROLE_COLORS = { owner: '#8b5cf6', admin: '#06b6d4', editor: '#10b981', developer: '#f59e0b' };

export default function TeamPage() {
    const [user, setUser] = useState(null);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showInvite, setShowInvite] = useState(false);
    const [showPerms, setShowPerms] = useState(false);
    const [invite, setInvite] = useState({ name: '', email: '', role: 'editor' });

    useEffect(() => {
        async function init() {
            const d = await fetchCurrentUser();
            setUser(d.user);
            const tenantId = d.user?.tenantId;
        const mockMembers = {
            'tenant-1': [
                { id: 'user-1', name: 'Marco Rossi', email: 'marco@bellacucina.com', role: 'owner', lastLogin: '2 hours ago', status: 'online' },
                { id: 'user-2', name: 'Sofia Bianchi', email: 'sofia@bellacucina.com', role: 'editor', lastLogin: '1 day ago', status: 'offline' },
                { id: 'user-3', name: 'Luca Verdi', email: 'luca@bellacucina.com', role: 'developer', lastLogin: '3 days ago', status: 'offline' },
            ],
            'tenant-2': [
                { id: 'user-4', name: 'Sarah Chen', email: 'sarah@techstart.com', role: 'owner', lastLogin: '1 hour ago', status: 'online' },
                { id: 'user-5', name: 'Alex Kim', email: 'alex@techstart.com', role: 'admin', lastLogin: '4 days ago', status: 'offline' },
            ],
            'tenant-3': [
                { id: 'user-6', name: 'James Wilson', email: 'james@greenleaf.com', role: 'owner', lastLogin: 'Just now', status: 'online' },
                { id: 'user-7', name: 'Emma Davis', email: 'emma@greenleaf.com', role: 'admin', lastLogin: '1 day ago', status: 'online' },
                { id: 'user-8', name: 'Ryan Park', email: 'ryan@greenleaf.com', role: 'editor', lastLogin: '2 days ago', status: 'offline' },
            ],
        };
            setMembers(mockMembers[tenantId] || []);
            setLoading(false);
        }
        init();
    }, []);

    if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner" style={{ width: 32, height: 32 }} /></div>;

    const isOwnerOrAdmin = user && (user.role === 'owner' || user.role === 'admin');

    return (
        <div className="animate-slide-up">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
                <div>
                    <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>Team</h1>
                    <p className="mono" style={{ color: 'var(--text-muted)', fontSize: 13, textTransform: 'uppercase' }}>Manage team members and permissions</p>
                </div>
                <div style={{ display: 'flex', gap: 16 }}>
                    <button className="btn btn-ghost mono" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }} onClick={() => setShowPerms(true)}>View Permissions</button>
                    {isOwnerOrAdmin && <button className="btn btn-primary mono" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }} onClick={() => setShowInvite(true)}>+ Invite Member</button>}
                </div>
            </div>

            <div className="card" style={{ padding: 0, borderRadius: 'var(--radius-subtle)', overflow: 'hidden', marginBottom: 40 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-color)', background: 'var(--bg-surface)' }}>
                            <th className="mono" style={{ padding: '16px 24px', textAlign: 'left', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Member</th>
                            <th className="mono" style={{ padding: '16px 24px', textAlign: 'left', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Role</th>
                            <th className="mono" style={{ padding: '16px 24px', textAlign: 'left', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Status</th>
                            <th className="mono" style={{ padding: '16px 24px', textAlign: 'left', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Last Active</th>
                            {isOwnerOrAdmin && <th className="mono" style={{ padding: '16px 24px', textAlign: 'right', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {members.map((m, i) => (
                            <tr key={m.id} style={{ borderBottom: i === members.length - 1 ? 'none' : '1px solid var(--border-color)' }}>
                                <td style={{ padding: '16px 24px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                        <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-hard)', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: 'var(--text-high)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16, textTransform: 'uppercase' }}>{m.name.charAt(0)}</div>
                                        <div>
                                            <div className="mono" style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-high)', marginBottom: 4 }}>{m.name} {m.id === user?.id && <span style={{ color: 'var(--text-muted)' }}>(you)</span>}</div>
                                            <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{m.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '16px 24px' }}><span className="badge mono" style={{ textTransform: 'uppercase', border: `1px solid ${ROLE_COLORS[m.role]}`, color: ROLE_COLORS[m.role], background: 'transparent' }}>{m.role}</span></td>
                                <td style={{ padding: '16px 24px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <div style={{ width: 8, height: 8, borderRadius: 'var(--radius-hard)', background: m.status === 'online' ? 'var(--text-high)' : 'var(--border-color)' }} />
                                        <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{m.status}</span>
                                    </div>
                                </td>
                                <td className="mono" style={{ padding: '16px 24px', fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{m.lastLogin}</td>
                                {isOwnerOrAdmin && (
                                    <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                                        {m.role !== 'owner' && (
                                            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                                                <select className="input mono" defaultValue={m.role} style={{ fontSize: 11, padding: '4px 8px', height: 'auto', textTransform: 'uppercase' }}>
                                                    <option value="admin">Admin</option>
                                                    <option value="editor">Editor</option>
                                                    <option value="developer">Developer</option>
                                                </select>
                                                <button className="btn btn-ghost btn-sm mono" style={{ color: 'var(--error)', borderColor: 'var(--error)', textTransform: 'uppercase' }}>Remove</button>
                                            </div>
                                        )}
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showInvite && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }} onClick={() => setShowInvite(false)}>
                    <div className="card" style={{ width: '100%', maxWidth: 400, padding: 32, borderRadius: 'var(--radius-subtle)', animation: 'slideUp 0.3s ease' }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                            <h3 style={{ fontSize: 18, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Invite Team Member</h3>
                            <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16 }} onClick={() => setShowInvite(false)}>✕</button>
                        </div>
                        <div style={{ marginBottom: 16 }}>
                            <label className="mono" style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Name</label>
                            <input className="input" value={invite.name} onChange={e => setInvite({ ...invite, name: e.target.value })} placeholder="Jane Doe" style={{ width: '100%' }} />
                        </div>
                        <div style={{ marginBottom: 16 }}>
                            <label className="mono" style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email</label>
                            <input className="input" type="email" value={invite.email} onChange={e => setInvite({ ...invite, email: e.target.value })} placeholder="jane@company.com" style={{ width: '100%' }} />
                        </div>
                        <div style={{ marginBottom: 32 }}>
                            <label className="mono" style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Role</label>
                            <select className="input" value={invite.role} onChange={e => setInvite({ ...invite, role: e.target.value })} style={{ width: '100%' }}>
                                <option value="admin">Administrator</option>
                                <option value="editor">Editor</option>
                                <option value="developer">Developer</option>
                            </select>
                        </div>
                        <button className="btn btn-primary mono" style={{ width: '100%', textTransform: 'uppercase', letterSpacing: '0.05em' }} onClick={() => { setMembers([...members, { id: 'new-' + Date.now(), ...invite, lastLogin: 'Never', status: 'offline' }]); setShowInvite(false); setInvite({ name: '', email: '', role: 'editor' }); }}>Send Invitation</button>
                    </div>
                </div>
            )}

            {showPerms && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }} onClick={() => setShowPerms(false)}>
                    <div className="card" style={{ width: '100%', maxWidth: 700, padding: 32, borderRadius: 'var(--radius-subtle)', animation: 'slideUp 0.3s ease' }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                            <h3 style={{ fontSize: 18, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Permission Matrix</h3>
                            <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16 }} onClick={() => setShowPerms(false)}>✕</button>
                        </div>
                        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-hard)' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-color)', background: 'var(--bg-surface)' }}>
                                        <th className="mono" style={{ padding: '12px 16px', textAlign: 'left', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Permission</th>
                                        <th className="mono" style={{ padding: '12px 16px', textAlign: 'center', fontSize: 10, color: ROLE_COLORS.owner, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Owner</th>
                                        <th className="mono" style={{ padding: '12px 16px', textAlign: 'center', fontSize: 10, color: ROLE_COLORS.admin, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Admin</th>
                                        <th className="mono" style={{ padding: '12px 16px', textAlign: 'center', fontSize: 10, color: ROLE_COLORS.editor, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Editor</th>
                                        <th className="mono" style={{ padding: '12px 16px', textAlign: 'center', fontSize: 10, color: ROLE_COLORS.developer, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Dev</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Object.keys(ROLE_PERMISSIONS.owner).map((_, i) => {
                                        const allPerms = [...new Set([...ROLE_PERMISSIONS.owner, ...ROLE_PERMISSIONS.admin, ...ROLE_PERMISSIONS.editor, ...ROLE_PERMISSIONS.developer])];
                                        const perm = allPerms[i];
                                        if (!perm) return null;
                                        return (
                                            <tr key={perm} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                                <td className="mono" style={{ padding: '12px 16px', fontSize: 11, color: 'var(--text-high)', textTransform: 'uppercase' }}>{perm.replace(/_/g, ' ')}</td>
                                                {['owner', 'admin', 'editor', 'developer'].map(role => (
                                                    <td key={role} style={{ padding: '12px 16px', textAlign: 'center' }}>{ROLE_PERMISSIONS[role].includes(perm) ? <span style={{ color: 'var(--text-high)', fontWeight: 700 }}>✓</span> : <span style={{ color: 'var(--border-color)' }}>—</span>}</td>
                                                ))}
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
