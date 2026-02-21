import { useState, useEffect } from 'react';
import { Palette, Type, Image, UploadCloud, Save } from 'lucide-react';
import { fetchCurrentUser, modifyTenant } from '../services/api';

export default function BrandingPage() {
    const [user, setUser] = useState(null);
    const [branding, setBranding] = useState({});
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function init() {
            const d = await fetchCurrentUser();
            setUser(d.user);
            setBranding(d.user?.tenant?.branding || {});
            setLoading(false);
        }
        init();
    }, []);

    function handleSave() {
        setSaving(true);
        modifyTenant({ branding });
        setTimeout(() => setSaving(false), 800);
    }

    if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner" style={{ width: 32, height: 32 }} /></div>;

    const FONTS = ['Inter', 'Outfit', 'Roboto', 'Open Sans', 'Poppins', 'Montserrat', 'Playfair Display', 'Raleway'];

    return (
        <div className="animate-slide-up">
            <div style={{ marginBottom: 40 }}>
                <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>Branding</h1>
                <p className="mono" style={{ color: 'var(--text-muted)', fontSize: 13, textTransform: 'uppercase' }}>Customize your brand colors, typography, and visual identity</p>
            </div>

            <div className="grid grid-2" style={{ gridTemplateColumns: '1fr 1.2fr', gap: 24 }}>
                {/* Controls */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    <div className="card" style={{ padding: 32, borderRadius: 'var(--radius-subtle)' }}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.05em' }}><Palette size={16}/> Colors</h3>
                        {[
                            { key: 'primaryColor', label: 'Primary Color' },
                            { key: 'secondaryColor', label: 'Secondary Color' },
                            { key: 'accentColor', label: 'Accent Color' },
                            { key: 'backgroundColor', label: 'Background Color' },
                        ].map(({ key, label }) => (
                            <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                                <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <input type="color" value={branding[key] || '#8b5cf6'} onChange={e => setBranding({ ...branding, [key]: e.target.value })} style={{ width: 32, height: 32, border: '1px solid var(--border-color)', borderRadius: 'var(--radius-hard)', cursor: 'pointer', padding: 0, background: 'none' }} />
                                    <code className="mono" style={{ fontSize: 11, color: 'var(--text-high)', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', padding: '4px 8px', borderRadius: 'var(--radius-hard)', textTransform: 'uppercase' }}>{branding[key] || '#8b5cf6'}</code>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="card" style={{ padding: 32, borderRadius: 'var(--radius-subtle)' }}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.05em' }}><Type size={16}/> Typography</h3>
                        <div style={{ marginBottom: 24 }}>
                            <label className="mono" style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Heading Font</label>
                            <select className="input" value={branding.fontHeading || 'Outfit'} onChange={e => setBranding({ ...branding, fontHeading: e.target.value })} style={{ width: '100%' }}>
                                {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="mono" style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Body Font</label>
                            <select className="input" value={branding.fontBody || 'Inter'} onChange={e => setBranding({ ...branding, fontBody: e.target.value })} style={{ width: '100%' }}>
                                {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="card" style={{ padding: 32, borderRadius: 'var(--radius-subtle)' }}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.05em' }}><Image size={16}/> Logo</h3>
                        <div style={{ border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-hard)', padding: 40, textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--text-muted)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}>
                            <div style={{ fontSize: 32, marginBottom: 16 }}><UploadCloud size={32} /></div>
                            <p className="mono" style={{ fontSize: 12, color: 'var(--text-high)', marginBottom: 8, textTransform: 'uppercase' }}>Click to upload logo</p>
                            <p className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>PNG, SVG or JPG (max 2MB)</p>
                        </div>
                    </div>

                    <button className="btn btn-primary mono" onClick={handleSave} disabled={saving} style={{ textTransform: 'uppercase', letterSpacing: '0.05em', padding: '16px' }}>
                        {saving ? 'Saving...' : <> <Save size={16}/> Save Branding</>}
                    </button>
                </div>

                {/* Preview */}
                <div className="card" style={{ padding: 0, overflow: 'hidden', borderRadius: 'var(--radius-subtle)', display: 'flex', flexDirection: 'column' }}>
                    <div className="mono" style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', background: 'var(--bg-primary)' }}>Live Preview</div>
                    <div style={{ background: branding.backgroundColor || 'var(--bg-primary)', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ padding: '24px 32px', borderBottom: `1px solid ${branding.primaryColor || '#8b5cf6'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ fontFamily: branding.fontHeading || 'Outfit', fontWeight: 800, fontSize: 24, color: branding.primaryColor || '#8b5cf6', textTransform: 'uppercase', letterSpacing: '-0.03em' }}>{user?.tenant?.name || 'Company'}</div>
                            <div className="mono" style={{ display: 'flex', gap: 24, fontFamily: branding.fontBody || 'Inter', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                                <span>Home</span><span>About</span><span>Services</span><span>Contact</span>
                            </div>
                        </div>
                        <div style={{ padding: '80px 40px', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                            <h1 style={{ fontFamily: branding.fontHeading || 'Outfit', fontSize: 48, fontWeight: 800, marginBottom: 16, color: 'var(--text-high)', letterSpacing: '-0.03em', textTransform: 'uppercase' }}>Welcome to {user?.tenant?.name}</h1>
                            <p className="mono" style={{ fontFamily: branding.fontBody || 'Inter', color: 'var(--text-muted)', fontSize: 13, marginBottom: 40, textTransform: 'uppercase' }}>Your tagline or mission statement goes here</p>
                            <span className="mono" style={{ background: branding.primaryColor || '#8b5cf6', color: 'var(--bg-primary)', padding: '16px 32px', borderRadius: 'var(--radius-hard)', fontWeight: 700, fontSize: 12, fontFamily: branding.fontBody || 'Inter', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Get Started</span>
                        </div>
                        <div style={{ padding: '40px 32px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                            {['Feature One', 'Feature Two', 'Feature Three'].map((f, i) => (
                                <div key={i} style={{ border: `1px solid ${branding.primaryColor || '#8b5cf6'}`, borderRadius: 'var(--radius-hard)', padding: 24, textAlign: 'center' }}>
                                    <div className="mono" style={{ width: 48, height: 48, borderRadius: 'var(--radius-hard)', border: `1px solid ${branding.primaryColor || '#8b5cf6'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: branding.primaryColor || '#8b5cf6', fontWeight: 700, fontSize: 16 }}>{i + 1}</div>
                                    <div style={{ fontFamily: branding.fontHeading || 'Outfit', fontWeight: 700, fontSize: 16, marginBottom: 8, color: 'var(--text-high)', textTransform: 'uppercase' }}>{f}</div>
                                    <div className="mono" style={{ fontFamily: branding.fontBody || 'Inter', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Description of this feature</div>
                                </div>
                            ))}
                        </div>
                        <div className="mono" style={{ padding: '24px 32px', borderTop: `1px solid ${branding.primaryColor || '#8b5cf6'}`, textAlign: 'center', fontFamily: branding.fontBody || 'Inter', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                            © 2026 {user?.tenant?.name}. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
