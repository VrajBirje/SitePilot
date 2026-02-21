import { useState, useEffect } from 'react';
import { User, Clock, Box, ArrowLeft } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchWebsites } from '../services/api';

export default function VersionsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [website, setWebsite] = useState(null);
    const [loading, setLoading] = useState(true);
    const [restoringId, setRestoringId] = useState(null);

    useEffect(() => {
        const data = fetchWebsites();
        setWebsite(data.websites?.find(w => w.id === id));
        setLoading(false);
    }, [id]);

    function handleRestore(versionId) {
        setRestoringId(versionId);
        setTimeout(() => { setRestoringId(null); alert('Version restored successfully! (simulated)'); }, 1500);
    }

    if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner" style={{ width: 32, height: 32 }} /></div>;
    if (!website) return <div className="empty-state"><h3>Website not found</h3></div>;

    const versions = [
        { id: 'v-5', version: 5, date: '2 hours ago', author: 'Marco Rossi', message: 'Updated hero section with new images', components: 8, status: 'current' },
        { id: 'v-4', version: 4, date: '1 day ago', author: 'Sofia Bianchi', message: 'Added testimonials section', components: 7, status: 'published' },
        { id: 'v-3', version: 3, date: '3 days ago', author: 'Marco Rossi', message: 'Redesigned pricing page', components: 6, status: 'published' },
        { id: 'v-2', version: 2, date: '1 week ago', author: 'Luca Verdi', message: 'Fixed mobile layout issues', components: 5, status: 'superseded' },
        { id: 'v-1', version: 1, date: '2 weeks ago', author: 'Marco Rossi', message: 'Initial website launch', components: 4, status: 'superseded' },
    ];

    return (
        <div className="animate-slide-up">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                    <button className="btn btn-ghost mono" style={{ textTransform: 'uppercase', display:'flex', alignItems:'center', gap:4 }} onClick={() => navigate(`/dashboard/websites/${id}`)}><ArrowLeft size={14}/> Back</button>
                    <div>
                        <h1 style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em', textTransform: 'uppercase', marginBottom: 8 }}>Version History</h1>
                        <p className="mono" style={{ color: 'var(--text-muted)', fontSize: 13, textTransform: 'uppercase' }}>{website.name} · {versions.length} versions</p>
                    </div>
                </div>
            </div>

            <div style={{ position: 'relative', paddingLeft: 40 }}>
                <div style={{ position: 'absolute', left: 19, top: 0, bottom: 0, width: 1, background: 'var(--border-color)' }} />
                {versions.map((v, i) => (
                    <div key={v.id} className="card" style={{ marginBottom: 24, position: 'relative', animation: `slideUp 0.4s ease ${i * 0.1}s both`, padding: 32, borderRadius: 'var(--radius-subtle)' }}>
                        <div style={{ position: 'absolute', left: -25, top: 36, width: 11, height: 11, borderRadius: 'var(--radius-hard)', background: i === 0 ? 'var(--text-high)' : 'var(--bg-primary)', border: '1px solid var(--text-high)' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                                    <span className="badge mono" style={{ textTransform: 'uppercase' }}>v{v.version}</span>
                                    {i === 0 && <span className="badge mono" style={{ background: 'var(--text-high)', color: 'var(--bg-primary)', textTransform: 'uppercase' }}>Current</span>}
                                    {v.status === 'published' && i !== 0 && <span className="badge mono" style={{ textTransform: 'uppercase' }}>Published</span>}
                                </div>
                                <p style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, color: 'var(--text-high)' }}>{v.message}</p>
                                <div className="mono" style={{ display: 'flex', gap: 24, fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                                    <span style={{display:'flex',alignItems:'center',gap:4}}><User size={12}/> {v.author}</span>
                                    <span style={{display:'flex',alignItems:'center',gap:4}}><Clock size={12}/> {v.date}</span>
                                    <span style={{display:'flex',alignItems:'center',gap:4}}><Box size={12}/> {v.components} components</span>
                                </div>
                            </div>
                            {i > 0 && (
                                <div style={{ display: 'flex', gap: 12 }}>
                                    <button className="btn btn-ghost btn-sm mono" style={{ textTransform: 'uppercase' }}>Preview</button>
                                    <button className="btn btn-primary btn-sm mono" onClick={() => handleRestore(v.id)} disabled={restoringId === v.id} style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        {restoringId === v.id ? 'Restoring...' : 'Restore'}
                                    </button>
                                </div>
                            )}
                        </div>
                        {i < versions.length - 1 && (
                            <div className="mono" style={{ marginTop: 24, borderTop: '1px solid var(--border-color)', paddingTop: 16, fontSize: 11, textTransform: 'uppercase' }}>
                                <div style={{ display: 'flex', gap: 16, color: 'var(--text-muted)' }}>
                                    <span style={{ color: 'var(--text-high)' }}>+{Math.floor(Math.random() * 5) + 1} components</span>
                                    <span style={{ color: 'var(--error)' }}>-{Math.floor(Math.random() * 2)} components</span>
                                    <span>~{Math.floor(Math.random() * 3) + 1} modified</span>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
