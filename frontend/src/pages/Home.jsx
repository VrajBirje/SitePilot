import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Bot, BarChart, Lock, Rocket, CreditCard, Building, Zap, Plus, ArrowRight, Menu, X } from 'lucide-react';

const FEATURES = [
    { icon: <Building size={24} />, title: 'Multi-Tenant Architecture', desc: 'Isolated environments for each organization with dedicated branding, users, and configurations.', color: '#8b5cf6' },
    { icon: <Bot size={24} />, title: 'AI Website Builder', desc: 'Generate layouts, content, and designs with intelligent AI assistance for any business type.', color: '#06b6d4' },
    { icon: <BarChart size={24} />, title: 'Analytics & Monitoring', desc: 'Real-time traffic analytics, performance metrics, and usage monitoring dashboards.', color: '#10b981' },
    { icon: <Lock size={24} />, title: 'Role-Based Access', desc: 'Granular permissions for owners, admins, editors, and developers within each tenant.', color: '#f59e0b' },
    { icon: <Rocket size={24} />, title: 'One-Click Deploy', desc: 'Deploy from preview to production with version history and rollback capability.', color: '#ec4899' },
    { icon: <CreditCard size={24} />, title: 'Subscription Management', desc: 'Flexible plans with automated billing, upgrades, and feature gating.', color: '#ef4444' },
];

const PLANS = [
    { name: 'Free', price: '$0', features: ['1 Website', '3 Pages', '100MB Storage', '5 AI Generations', 'Platform Subdomain'], highlight: false },
    { name: 'Starter', price: '$9', features: ['3 Websites', '10 Pages', '1GB Storage', '50 AI Generations', '1 Custom Domain', 'Analytics', '3 Team Members'], highlight: false },
    { name: 'Professional', price: '$29', features: ['10 Websites', '50 Pages', '10GB Storage', '500 AI Generations', '5 Custom Domains', 'Advanced Analytics', '10 Team Members', 'Version History', 'Collaboration'], highlight: true },
    { name: 'Enterprise', price: '$99', features: ['Unlimited Everything', '100GB Storage', 'Unlimited AI', 'Unlimited Domains', 'Full Analytics', 'Unlimited Team', 'Priority Support', 'Custom Integrations'], highlight: false },
];

const DEMO_USERS = [
    { name: 'Marco (Owner)', email: 'marco@bellacucina.com', tenant: 'Bella Cucina', plan: 'Professional' },
    { name: 'Sarah (Owner)', email: 'sarah@techstart.com', tenant: 'TechStart Academy', plan: 'Starter' },
    { name: 'James (Owner)', email: 'james@greenleaf.com', tenant: 'GreenLeaf Studios', plan: 'Enterprise' },
];

export default function LandingPage() {
    const navigate = useNavigate();
    const { authToken } = useAuth();
    const [loginLoading, setLoginLoading] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    async function quickLogin(email) {
        setLoginLoading(email);
        try {
            const result = loginUser(email, 'demo123');
            if (result.ok) navigate('/dashboard');
        } catch (e) { }
        setLoginLoading(null);
    }

    return (
        <div style={{ minHeight: '100vh' }}>
            {/* Nav */}
            <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-color)', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <Zap size={24} />
                    <span className="logo-text" style={{ fontWeight: 800, fontSize: 'clamp(16px, 5vw, 22px)', letterSpacing: '-0.05em' }}>Site Pilot</span>
                </div>
                
                {/* Desktop Menu */}
                <div style={{ display: 'flex', gap: 32, alignItems: 'center', '@media (max-width: 768px)': { display: 'none' } }}>
                    <Link to="#features" style={{ color: 'var(--text-muted)', fontSize: 14, fontWeight: 500 }}>Features</Link>
                    <Link to="#pricing" style={{ color: 'var(--text-muted)', fontSize: 14, fontWeight: 500 }}>Pricing</Link>
                    <Link to="#demo" style={{ color: 'var(--text-muted)', fontSize: 14, fontWeight: 500 }}>Demo</Link>
                    {authToken ? (
                        <button onClick={() => navigate('/dashboard')} className="btn btn-primary btn-sm">Dashboard</button>
                    ) : (
                        <>
                            <button onClick={() => navigate('/login')} className="btn btn-secondary btn-sm">Sign In</button>
                            <button onClick={() => navigate('/register')} className="btn btn-primary btn-sm">Get Started</button>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button 
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    style={{ background: 'transparent', border: 'none', color: 'var(--text-high)', cursor: 'pointer', display: 'none', '@media (max-width: 768px)': { display: 'flex' } }}
                    className="mobile-menu-btn">
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div style={{ position: 'fixed', top: 60, left: 0, right: 0, background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-color)', padding: '16px', display: 'flex', flexDirection: 'column', gap: 16, zIndex: 99 }}>
                    <Link to="#features" style={{ color: 'var(--text-muted)', fontSize: 14, fontWeight: 500 }} onClick={() => setMobileMenuOpen(false)}>Features</Link>
                    <Link to="#pricing" style={{ color: 'var(--text-muted)', fontSize: 14, fontWeight: 500 }} onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
                    <Link to="#demo" style={{ color: 'var(--text-muted)', fontSize: 14, fontWeight: 500 }} onClick={() => setMobileMenuOpen(false)}>Demo</Link>
                    <div style={{ display: 'flex', gap: 12, flexDirection: 'column' }}>
                        {authToken ? (
                            <button onClick={() => { navigate('/dashboard'); setMobileMenuOpen(false); }} className="btn btn-primary btn-sm" style={{ width: '100%' }}>Dashboard</button>
                        ) : (
                            <>
                                <button onClick={() => { navigate('/login'); setMobileMenuOpen(false); }} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>Sign In</button>
                                <button onClick={() => { navigate('/register'); setMobileMenuOpen(false); }} className="btn btn-primary btn-sm" style={{ width: '100%' }}>Get Started</button>
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* Hero */}
            <section style={{ paddingTop: 'clamp(100px, 20vh, 160px)', paddingBottom: 'clamp(60px, 10vh, 100px)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'relative', maxWidth: 1000, margin: '0 auto', padding: '0 16px' }}>
                    <div className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid var(--border-color)', borderRadius: 'var(--radius-hard)', padding: '8px 16px', marginBottom: 32, fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        <span>v2.0</span> // Minimal Modern
                    </div>
                    <h1 className="animate-slide-up" style={{ fontSize: 'clamp(32px, 8vw, 96px)', fontWeight: 900, lineHeight: 1, marginBottom: 32, letterSpacing: '-0.04em', textTransform: 'uppercase' }}>
                        BUILD WEBSITES<br /><span style={{ color: 'var(--primary)' }}>FOR EVERY ORG</span>
                    </h1>
                    <p className="animate-slide-up" style={{ fontSize: 'clamp(16px, 4vw, 20px)', color: 'var(--text-muted)', maxWidth: 640, margin: '0 auto 48px', lineHeight: 1.6, animationDelay: '0.1s' }}>
                        The complete SaaS platform to create, customize, deploy, and manage websites for multiple organizations.
                    </p>
                    <div className="animate-slide-up" style={{ display: 'flex', gap: 16, justifyContent: 'center', animationDelay: '0.2s', flexWrap: 'wrap', padding: '0 16px' }}>
                        <button onClick={() => navigate('/register')} className="btn btn-primary btn-lg">
                            Start Building Free
                        </button>
                        <button onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })} className="btn btn-secondary btn-lg">
                            Try Demo
                        </button>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section id="features" style={{ padding: 'clamp(60px, 10vh, 120px) 16px', maxWidth: 1200, margin: '0 auto', borderTop: '1px solid var(--border-color)' }}>
                <h2 style={{ fontSize: 'clamp(28px, 5vw, 64px)', fontWeight: 800, marginBottom: 16, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>Everything You Need</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: 80, fontSize: 'clamp(16px, 3vw, 20px)' }}>A complete ecosystem for multi-tenant website management.</p>
                <div className="grid grid-3">
                    {FEATURES.map((f, i) => (
                        <div key={i} className="card" style={{ animation: `slideUp 0.5s ease ${i * 0.1}s both`, borderRadius: 'var(--radius-hard)' }}>
                            <div style={{ width: 48, height: 48, border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, marginBottom: 24 }}>{f.icon}</div>
                            <h3 style={{ fontSize: 20, marginBottom: 12, fontWeight: 700, letterSpacing: '-0.02em' }}>{f.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: 15, lineHeight: 1.6 }}>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Pricing */}
            <section id="pricing" style={{ padding: 'clamp(60px, 10vh, 120px) 16px', background: 'var(--bg-surface)', borderTop: '1px solid var(--border-color)' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <h2 style={{ fontSize: 'clamp(28px, 5vw, 64px)', fontWeight: 800, marginBottom: 16, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>Transparent Pricing</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: 80, fontSize: 'clamp(16px, 3vw, 20px)' }}>Choose the plan that fits your organization.</p>
                    <div className="grid grid-4">
                        {PLANS.map((p, i) => (
                            <div key={i} className="card" style={{ position: 'relative', border: p.highlight ? '1px solid var(--text-high)' : undefined, animation: `slideUp 0.5s ease ${i * 0.1}s both`, borderRadius: 'var(--radius-hard)' }}>
                                {p.highlight && <div className="mono" style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'var(--text-high)', color: 'var(--bg-primary)', padding: '4px 16px', fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap', textTransform: 'uppercase' }}>POPULAR</div>}
                                <h3 style={{ fontSize: 20, marginBottom: 8, fontWeight: 700 }}>{p.name}</h3>
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 24 }}>
                                    <span style={{ fontSize: 42, fontWeight: 900, letterSpacing: '-0.05em' }}>{p.price}</span>
                                    <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>/mo</span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                                    {p.features.map((f, j) => (
                                        <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-muted)' }}>
                                            <Plus size={12} style={{ color: 'var(--text-high)', flexShrink: 0 }} /> {f}
                                        </div>
                                    ))}
                                </div>
                                <button onClick={() => navigate('/register?plan=' + p.name.toLowerCase())} className={`btn ${p.highlight ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%' }}>
                                    {p.name === 'Free' ? 'Start Free' : 'Get Started'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Demo */}
            <section id="demo" style={{ padding: 'clamp(60px, 10vh, 120px) 16px', maxWidth: 800, margin: '0 auto', borderTop: '1px solid var(--border-color)' }}>
                <h2 style={{ fontSize: 'clamp(28px, 5vw, 64px)', fontWeight: 800, marginBottom: 16, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>Try It Now</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: 40, fontSize: 'clamp(16px, 3vw, 20px)' }}>Quick-login as a demo tenant to explore the platform.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {DEMO_USERS.map((u, i) => (
                        <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', animation: `slideUp 0.5s ease ${i * 0.1}s both`, borderRadius: 'var(--radius-hard)', flexDirection: 'column', gap: 12, padding: '20px' }} onClick={() => quickLogin(u.email)}>
                            <div style={{ width: '100%' }}>
                                <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.02em' }}>{u.tenant}</div>
                                <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{u.name} · {u.email}</div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 16, width: '100%', justifyContent: 'space-between' }}>
                                <span className="badge">{u.plan}</span>
                                <button className="btn btn-primary btn-sm" disabled={loginLoading === u.email}>
                                    {loginLoading === u.email ? <span className="spinner" /> : <>Login <ArrowRight size={12} /></>}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                <p className="mono" style={{ textAlign: 'center', marginTop: 24, fontSize: 12, color: 'var(--text-muted)' }}>Password for all demo accounts: <code style={{ background: 'var(--bg-surface)', padding: '4px 8px', border: '1px solid var(--border-color)' }}>demo123</code></p>
            </section>

            {/* Footer */}
            <footer style={{ padding: 'clamp(32px, 5vh, 40px) 16px', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
                    <Zap size={20} />
                    <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: '-0.05em' }}>Site Pilot</span>
                </div>
                <p className="mono" style={{ color: 'var(--text-muted)', fontSize: 12 }}>© 2026 Site Pilot. Minimal Modern Design System.</p>
            </footer>
        </div>
    );
}
