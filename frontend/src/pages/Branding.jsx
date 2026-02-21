import { useState, useEffect, useRef } from 'react';
import { Palette, Type, Image, UploadCloud, Save, CheckCircle, AlertCircle, Briefcase, X } from 'lucide-react';
import { fetchCurrentUser, fetchBranding, modifyTenant, uploadLogo } from '../services/api';

export default function BrandingPage() {
    const [user, setUser] = useState(null);
    const [branding, setBranding] = useState({});
    const [saving, setSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState(null); // 'ok' | 'error' | null
    const [uploading, setUploading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [serviceForm, setServiceForm] = useState({ name: '', description: '', price: '' });
    const logoInputRef = useRef(null);

    useEffect(() => {
        async function init() {
            const [{ user: u }, { branding: b }] = await Promise.all([
                fetchCurrentUser(),
                fetchBranding(),
            ]);
            setUser(u);
            // Merge branding from dedicated endpoint (authoritative)
            setBranding(b || u?.tenant?.branding || {});
            setLoading(false);
        }
        init();
    }, []);

    // Helpers to normalize hex colors and convert to rgba
    function normalizeHex(val) {
        if (!val) return '';
        let s = String(val).trim();
        if (!s) return '';
        if (!s.startsWith('#')) s = `#${s}`;
        const three = /^#([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/i;
        const six = /^#([0-9a-fA-F]{6})$/i;
        const m3 = s.match(three);
        if (m3) return `#${m3[1]}${m3[1]}${m3[2]}${m3[2]}${m3[3]}${m3[3]}`.toLowerCase();
        const m6 = s.match(six);
        if (m6) return s.toLowerCase();
        return s;
    }

    function hexToRgba(hex, alpha = 1) {
        const h = normalizeHex(hex);
        if (!h) return null;
        const n = parseInt(h.slice(1), 16);
        const r = (n >> 16) & 255;
        const g = (n >> 8) & 255;
        const b = n & 255;
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function isLightHex(hex) {
        const h = normalizeHex(hex);
        if (!h) return false;
        const n = parseInt(h.slice(1), 16);
        const r = (n >> 16) & 255;
        const g = (n >> 8) & 255;
        const b = n & 255;
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        return lum > 0.7;
    }

    async function handleSave() {
        setSaving(true);
        setSaveStatus(null);
        const result = await modifyTenant(branding);
        setSaveStatus(result.ok ? 'ok' : 'error');
        setSaving(false);
        setTimeout(() => setSaveStatus(null), 3000);
    }

    async function handleLogoUpload(e) {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        const result = await uploadLogo(file);
        if (result.ok) setBranding(prev => ({ ...prev, logo: result.logo }));
        setUploading(false);
    }

    function handleAddService() {
        if (!serviceForm.name.trim()) {
            alert('Service name is required');
            return;
        }
        const newService = {
            name: serviceForm.name,
            description: serviceForm.description,
            price: serviceForm.price ? parseFloat(serviceForm.price) : 0,
        };
        setBranding(prev => ({
            ...prev,
            services: [...(prev.services || []), newService],
        }));
        setServiceForm({ name: '', description: '', price: '' });
    }

    function handleRemoveService(index) {
        setBranding(prev => ({
            ...prev,
            services: prev.services?.filter((_, i) => i !== index) || [],
        }));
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
                            { key: 'bgColor', label: 'Background Color' },
                            { key: 'textColor', label: 'Text Color' },
                        ].map(({ key, label }) => {
                            const val = branding?.[key];
                            const hex = val ? normalizeHex(val) : '';
                            const defaultHex = key === 'bgColor' ? (normalizeHex(branding?.backgroundColor) || '#ffffff') : '#8b5cf6';
                            return (
                                <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                                    <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <input type="color" value={hex || defaultHex} onChange={e => setBranding({ ...branding, [key]: e.target.value })} style={{ width: 32, height: 32, border: '1px solid var(--border-color)', borderRadius: 'var(--radius-hard)', cursor: 'pointer', padding: 0, background: 'none' }} />
                                        <code className="mono" style={{ fontSize: 11, color: 'var(--text-high)', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', padding: '4px 8px', borderRadius: 'var(--radius-hard)', textTransform: 'uppercase' }}>{hex || defaultHex}</code>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="card" style={{ padding: 32, borderRadius: 'var(--radius-subtle)' }}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.05em' }}><Briefcase size={16}/> Services</h3>
                        <div style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <input className="input" type="text" placeholder="Service name" value={serviceForm.name} onChange={e => setServiceForm({ ...serviceForm, name: e.target.value })} style={{ width: '100%' }} />
                            <textarea className="input" placeholder="Description" value={serviceForm.description} onChange={e => setServiceForm({ ...serviceForm, description: e.target.value })} style={{ width: '100%', minHeight: 60, fontFamily: 'Inter', fontSize: 13 }} />
                            <input className="input" type="number" placeholder="Price ($)" value={serviceForm.price} onChange={e => setServiceForm({ ...serviceForm, price: e.target.value })} style={{ width: '100%' }} />
                            <button className="btn btn-primary mono" onClick={handleAddService} style={{ textTransform: 'uppercase', letterSpacing: '0.05em', padding: '10px', fontSize: 12 }}>
                                + Add Service
                            </button>
                        </div>
                        {branding.services?.length > 0 && (
                            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 16 }}>
                                {branding.services.map((service, idx) => (
                                    <div key={idx} style={{ marginBottom: 12, padding: 12, background: 'var(--bg-primary)', borderRadius: 'var(--radius-hard)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 700, fontSize: 12, color: 'var(--text-high)', marginBottom: 4 }}>{service.name}</div>
                                            {service.description && <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{service.description}</div>}
                                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>${service.price || 0}</div>
                                        </div>
                                        <button onClick={() => handleRemoveService(idx)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 4 }}>
                                            <X size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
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
                        {/* Hidden file input */}
                        <input ref={logoInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleLogoUpload} />
                        {branding.logo && (
                            <div style={{ marginBottom: 16, padding: 16, border: '1px solid var(--border-color)', borderRadius: 'var(--radius-hard)', textAlign: 'center' }}>
                                <img src={branding.logo} alt="Logo" style={{ maxHeight: 64, maxWidth: '100%', objectFit: 'contain' }} />
                            </div>
                        )}
                        <div
                            onClick={() => logoInputRef.current?.click()}
                            style={{ border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-hard)', padding: 40, textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--text-muted)'}
                            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}
                        >
                            <div style={{ fontSize: 32, marginBottom: 16 }}>{uploading ? <span className="spinner" style={{ width: 32, height: 32 }} /> : <UploadCloud size={32} />}</div>
                            <p className="mono" style={{ fontSize: 12, color: 'var(--text-high)', marginBottom: 8, textTransform: 'uppercase' }}>{uploading ? 'Uploading...' : branding.logo ? 'Click to replace logo' : 'Click to upload logo'}</p>
                            <p className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>PNG, SVG or JPG (max 5MB)</p>
                        </div>
                    </div>

                    {saveStatus && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', border: `1px solid ${saveStatus === 'ok' ? '#10b981' : '#ef4444'}`, borderRadius: 'var(--radius-hard)', color: saveStatus === 'ok' ? '#10b981' : '#ef4444', fontSize: 13 }}>
                            {saveStatus === 'ok' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                            {saveStatus === 'ok' ? 'Branding saved successfully!' : 'Failed to save. Please try again.'}
                        </div>
                    )}

                    <button className="btn btn-primary mono" onClick={handleSave} disabled={saving} style={{ textTransform: 'uppercase', letterSpacing: '0.05em', padding: '16px' }}>
                        {saving ? 'Saving...' : <> <Save size={16}/> Save Branding</>}
                    </button>
                </div>

                {/* Preview */}
                    <div className="card" style={{ padding: 0, overflow: 'hidden', borderRadius: 'var(--radius-subtle)', display: 'flex', flexDirection: 'column', minHeight: 600 }}>
                    <div className="mono" style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', background: 'var(--bg-primary)' }}>Live Preview</div>
                    <div style={{ background: normalizeHex(branding.bgColor) || normalizeHex(branding.backgroundColor) || '#1a1a2e', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        <div style={{ padding: '24px 32px', borderBottom: `1px solid ${normalizeHex(branding.primaryColor) || '#8b5cf6'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ fontFamily: branding.fontHeading || 'Outfit', fontWeight: 800, fontSize: 24, color: normalizeHex(branding.primaryColor) || '#8b5cf6', textTransform: 'uppercase', letterSpacing: '-0.03em' }}>{user?.tenant?.name || 'Company'}</div>
                            <div className="mono" style={{ display: 'flex', gap: 24, fontFamily: branding.fontBody || 'Inter', fontSize: 11, color: normalizeHex(branding.textColor) || '#ffffff', textTransform: 'uppercase' }}>
                                <span style={{ cursor: 'pointer', opacity: 0.8 }}>Home</span><span style={{ cursor: 'pointer', opacity: 0.8 }}>About</span><span style={{ cursor: 'pointer', opacity: 0.8 }}>Services</span><span style={{ cursor: 'pointer', opacity: 0.8 }}>Contact</span>
                            </div>
                        </div>
                        <div style={{ padding: '60px 40px', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', overflow: 'auto' }}>
                            <h1 style={{ fontFamily: branding.fontHeading || 'Outfit', fontSize: 42, fontWeight: 800, marginBottom: 16, color: normalizeHex(branding.textColor) || '#ffffff', letterSpacing: '-0.03em', textTransform: 'uppercase' }}>Welcome to {user?.tenant?.name}</h1>
                            <p className="mono" style={{ fontFamily: branding.fontBody || 'Inter', color: hexToRgba(branding.textColor, 0.75) || 'rgba(255, 255, 255, 0.75)', fontSize: 13, marginBottom: 40, textTransform: 'uppercase', maxWidth: 500 }}>Your tagline or mission statement goes here</p>
                            <span className="mono" style={{ background: normalizeHex(branding.primaryColor) || '#8b5cf6', color: isLightHex(branding.primaryColor) ? '#111' : '#fff', padding: '14px 32px', borderRadius: 'var(--radius-hard)', fontWeight: 700, fontSize: 12, fontFamily: branding.fontBody || 'Inter', textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer', transition: 'opacity 0.2s', opacity: 0.9 }}>Get Started</span>
                        </div>
                        <div style={{ padding: '40px 32px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                            {['Feature One', 'Feature Two', 'Feature Three'].map((f, i) => (
                                <div key={i} style={{ border: `1px solid ${normalizeHex(branding.primaryColor) || '#8b5cf6'}`, borderRadius: 'var(--radius-hard)', padding: 24, textAlign: 'center' }}>
                                    <div className="mono" style={{ width: 48, height: 48, borderRadius: 'var(--radius-hard)', border: `2px solid ${normalizeHex(branding.primaryColor) || '#8b5cf6'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: normalizeHex(branding.primaryColor) || '#8b5cf6', fontWeight: 700, fontSize: 16 }}>{i + 1}</div>
                                    <div style={{ fontFamily: branding.fontHeading || 'Outfit', fontWeight: 700, fontSize: 14, marginBottom: 8, color: normalizeHex(branding.textColor) || '#ffffff', textTransform: 'uppercase' }}>{f}</div>
                                    <div className="mono" style={{ fontFamily: branding.fontBody || 'Inter', fontSize: 11, color: hexToRgba(branding.textColor, 0.65) || 'rgba(255, 255, 255, 0.65)', textTransform: 'uppercase' }}>Description of this feature</div>
                                </div>
                            ))}
                        </div>
                        <div className="mono" style={{ padding: '24px 32px', borderTop: `1px solid ${normalizeHex(branding.primaryColor) || '#8b5cf6'}`, textAlign: 'center', fontFamily: branding.fontBody || 'Inter', fontSize: 10, color: hexToRgba(branding.textColor, 0.6) || 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase' }}>
                            © 2026 {user?.tenant?.name}. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
