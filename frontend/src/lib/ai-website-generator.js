// AI Website Generator — Generates complete, self-contained HTML websites
// Simulates an LLM that produces production-quality websites from prompts

function detectBusinessType(prompt) {
    const p = prompt.toLowerCase();
    if (p.includes('restaurant') || p.includes('food') || p.includes('cafe') || p.includes('dining') || p.includes('bakery') || p.includes('pizza') || p.includes('sushi') || p.includes('bar')) return 'restaurant';
    if (p.includes('tech') || p.includes('software') || p.includes('saas') || p.includes('app') || p.includes('startup') || p.includes('ai') || p.includes('cloud')) return 'technology';
    if (p.includes('school') || p.includes('education') || p.includes('course') || p.includes('learn') || p.includes('academy') || p.includes('university')) return 'education';
    if (p.includes('design') || p.includes('creative') || p.includes('agency') || p.includes('portfolio') || p.includes('studio') || p.includes('photo') || p.includes('art')) return 'creative';
    if (p.includes('shop') || p.includes('store') || p.includes('ecommerce') || p.includes('product') || p.includes('retail') || p.includes('fashion') || p.includes('boutique')) return 'ecommerce';
    if (p.includes('health') || p.includes('medical') || p.includes('doctor') || p.includes('clinic') || p.includes('hospital') || p.includes('dental') || p.includes('fitness') || p.includes('gym') || p.includes('yoga')) return 'healthcare';
    if (p.includes('law') || p.includes('consult') || p.includes('finance') || p.includes('real estate') || p.includes('insurance') || p.includes('accounting')) return 'professional';
    return 'general';
}

function extractDetails(prompt) {
    const details = {};
    const nameMatch = prompt.match(/(?:called|named|for)\s+["']?([A-Z][A-Za-z\s&']{1,30})["']?/i);
    if (nameMatch) details.businessName = nameMatch[1].trim();
    if (prompt.match(/blue/i)) details.colorHint = 'blue';
    if (prompt.match(/red/i)) details.colorHint = 'red';
    if (prompt.match(/green/i)) details.colorHint = 'green';
    if (prompt.match(/purple/i)) details.colorHint = 'purple';
    if (prompt.match(/orange/i)) details.colorHint = 'orange';
    if (prompt.match(/pink/i)) details.colorHint = 'pink';
    if (prompt.match(/dark/i)) details.darkMode = true;
    if (prompt.match(/light/i)) details.darkMode = false;
    if (prompt.match(/minimal/i)) details.style = 'minimal';
    if (prompt.match(/modern/i)) details.style = 'modern';
    if (prompt.match(/elegant/i)) details.style = 'elegant';
    if (prompt.match(/bold/i)) details.style = 'bold';
    return details;
}

const COLOR_SCHEMES = {
    default: { primary: '#8b5cf6', secondary: '#6d28d9', accent: '#06b6d4', bg: '#0a0a0f', bgCard: '#12121a', text: '#f0f0f5', textMuted: '#a0a0b8' },
    blue: { primary: '#3b82f6', secondary: '#2563eb', accent: '#06b6d4', bg: '#0a0f1a', bgCard: '#111827', text: '#f0f5ff', textMuted: '#94a3b8' },
    red: { primary: '#ef4444', secondary: '#dc2626', accent: '#f59e0b', bg: '#0f0a0a', bgCard: '#1a1111', text: '#fef2f2', textMuted: '#b8a0a0' },
    green: { primary: '#10b981', secondary: '#059669', accent: '#3b82f6', bg: '#0a0f0d', bgCard: '#111a16', text: '#f0fdf4', textMuted: '#a0b8ad' },
    purple: { primary: '#a855f7', secondary: '#7e22ce', accent: '#ec4899', bg: '#0f0a1a', bgCard: '#1a1127', text: '#f5f0ff', textMuted: '#b8a0d4' },
    orange: { primary: '#f59e0b', secondary: '#d97706', accent: '#ef4444', bg: '#0f0d0a', bgCard: '#1a1611', text: '#fffbeb', textMuted: '#b8ad92' },
    pink: { primary: '#ec4899', secondary: '#db2777', accent: '#8b5cf6', bg: '#0f0a0d', bgCard: '#1a1116', text: '#fdf2f8', textMuted: '#b8a0ad' },
    
    // Industry specific themes
    restaurant: { primary: '#ef4444', secondary: '#b91c1c', accent: '#f59e0b', bg: '#0c0a09', bgCard: '#1c1917', text: '#fafaf9', textMuted: '#a8a29e' },
    technology: { primary: '#3b82f6', secondary: '#1d4ed8', accent: '#06b6d4', bg: '#020617', bgCard: '#0f172a', text: '#f8fafc', textMuted: '#94a3b8' },
    education: { primary: '#10b981', secondary: '#047857', accent: '#3b82f6', bg: '#022c22', bgCard: '#064e3b', text: '#ecfdf5', textMuted: '#6ee7b7' },
    creative: { primary: '#a855f7', secondary: '#7e22ce', accent: '#ec4899', bg: '#170f1e', bgCard: '#2a1a3a', text: '#faf5ff', textMuted: '#d8b4fe' },
    ecommerce: { primary: '#d4af37', secondary: '#b5952f', accent: '#f3f4f6', bg: '#000000', bgCard: '#111111', text: '#ffffff', textMuted: '#9ca3af' },
    healthcare: { primary: '#0ea5e9', secondary: '#0369a1', accent: '#14b8a6', bg: '#082f49', bgCard: '#0c4a6e', text: '#f0f9ff', textMuted: '#7dd3fc' },
    professional: { primary: '#64748b', secondary: '#475569', accent: '#38bdf8', bg: '#0f172a', bgCard: '#1e293b', text: '#f8fafc', textMuted: '#cbd5e1' },
};

const WEBSITE_TEMPLATES = {
    restaurant: (name, colors) => ({
        title: name || 'Bella Cucina',
        nav: ['Home', 'Menu', 'About', 'Reservations', 'Gallery', 'Contact'],
        sections: [
            { type: 'hero', heading: `Welcome to ${name || 'Bella Cucina'}`, sub: 'Authentic Italian cuisine crafted with passion, served with love. Experience the flavors of Italy in every bite.', cta: 'Reserve a Table', ctaSecondary: 'View Menu' },
            {
                type: 'features', heading: 'Why Dine With Us', items: [
                    { icon: 'chef-hat', title: 'Master Chefs', desc: 'Our internationally trained chefs bring decades of culinary excellence to every dish.' },
                    { icon: 'leaf', title: 'Fresh Ingredients', desc: 'Locally sourced, organic ingredients ensuring the finest quality in every meal.' },
                    { icon: 'wine', title: 'Curated Wine List', desc: 'An extensive collection of wines handpicked to complement our cuisine perfectly.' },
                    { icon: 'music', title: 'Live Music', desc: 'Enjoy ambient live performances every Friday and Saturday evening.' },
                ]
            },
            {
                type: 'menu', heading: 'Our Signature Dishes', items: [
                    { name: 'Truffle Risotto', desc: 'Arborio rice with black truffle, parmesan, and fresh herbs', price: '$32' },
                    { name: 'Osso Buco Milano', desc: 'Braised veal shank with gremolata and saffron risotto', price: '$38' },
                    { name: 'Lobster Linguine', desc: 'Fresh Maine lobster with cherry tomatoes and basil', price: '$42' },
                    { name: 'Tiramisu Classico', desc: 'Classic Italian dessert with mascarpone and espresso', price: '$16' },
                ]
            },
            {
                type: 'testimonials', heading: 'Guest Reviews', items: [
                    { text: 'The most authentic Italian food I\'ve had outside of Rome. The truffle risotto is absolutely divine!', author: 'Maria S.', role: 'Food Critic' },
                    { text: 'Perfect ambiance for our anniversary dinner. The wine pairing was exceptional.', author: 'James & Elena P.', role: 'Regular Guests' },
                    { text: 'Every visit feels special. The attention to detail and quality is consistently outstanding.', author: 'David L.', role: 'Michelin Guide' },
                ]
            },
            { type: 'gallery', heading: 'Gallery' },
            { type: 'cta', heading: 'Reserve Your Table', sub: 'Experience an unforgettable dining journey. Book your table today and let us create a memorable evening for you.', cta: 'Make a Reservation' },
            { type: 'contact', heading: 'Visit Us', address: '125 Mulberry Street, Little Italy, NYC 10013', phone: '(212) 555-0189', email: 'reservations@bellacucina.com', hours: 'Tue-Sun: 5:00 PM - 11:00 PM' },
        ]
    }),

    technology: (name, colors) => ({
        title: name || 'NexusAI',
        nav: ['Home', 'Features', 'Pricing', 'About', 'Docs', 'Contact'],
        sections: [
            { type: 'hero', heading: `Ship faster with ${name || 'NexusAI'}`, sub: 'The AI-powered development platform that transforms how teams build, deploy, and scale modern applications. 10x your engineering velocity.', cta: 'Start Free Trial', ctaSecondary: 'Watch Demo' },
            {
                type: 'stats', items: [
                    { value: '50K+', label: 'Developers' }, { value: '99.99%', label: 'Uptime' },
                    { value: '10x', label: 'Faster Deploys' }, { value: '150+', label: 'Countries' },
                ]
            },
            {
                type: 'features', heading: 'Built for Modern Teams', items: [
                    { icon: 'zap', title: 'AI Code Assistant', desc: 'Intelligent code completion, refactoring, and bug detection powered by next-gen AI models.' },
                    { icon: 'refresh-cw', title: 'CI/CD Pipeline', desc: 'Automated testing, building, and deployment with zero-config continuous integration.' },
                    { icon: 'bar-chart-2', title: 'Real-time Analytics', desc: 'Monitor performance, track errors, and gain insights with beautiful dashboards.' },
                    { icon: 'shield', title: 'Enterprise Security', desc: 'SOC2 certified, end-to-end encryption, and advanced threat protection built in.' },
                    { icon: 'globe', title: 'Global Edge Network', desc: 'Deploy to 300+ edge locations worldwide in milliseconds. Lightning fast everywhere.' },
                    { icon: 'plug', title: 'Seamless Integrations', desc: 'Connect with GitHub, Slack, Jira, and 200+ tools your team already uses.' },
                ]
            },
            {
                type: 'pricing', heading: 'Simple, Transparent Pricing', items: [
                    { name: 'Starter', price: '$0', period: '/month', desc: 'For individual developers', features: ['5 Projects', '1GB Storage', 'Community Support', 'Basic Analytics'], featured: false },
                    { name: 'Pro', price: '$29', period: '/month', desc: 'For growing teams', features: ['Unlimited Projects', '100GB Storage', 'Priority Support', 'Advanced Analytics', 'Custom Domains', 'Team Collaboration'], featured: true },
                    { name: 'Enterprise', price: 'Custom', period: '', desc: 'For large organizations', features: ['Everything in Pro', 'Dedicated Support', 'SLA Guarantee', 'Custom Integrations', 'On-premise Option', 'SOC2 Compliance'], featured: false },
                ]
            },
            {
                type: 'testimonials', heading: 'Trusted by Engineering Teams', items: [
                    { text: 'NexusAI cut our deployment time from hours to minutes. Our engineering team can now focus on what matters — building great products.', author: 'Sarah Chen', role: 'CTO at ScaleUp' },
                    { text: 'The AI code assistant alone saved us 200+ engineering hours per month. ROI was immediate.', author: 'Marcus Williams', role: 'VP Eng at DataFlow' },
                ]
            },
            { type: 'cta', heading: 'Start Building Today', sub: 'Join 50,000+ developers who ship faster with NexusAI. No credit card required.', cta: 'Get Started Free' },
        ]
    }),

    education: (name, colors) => ({
        title: name || 'BrightPath Academy',
        nav: ['Home', 'Courses', 'Instructors', 'About', 'Blog', 'Enroll'],
        sections: [
            { type: 'hero', heading: `Transform Your Future with ${name || 'BrightPath Academy'}`, sub: 'World-class education meets cutting-edge technology. Learn from industry experts and gain the skills employers actually want.', cta: 'Browse Courses', ctaSecondary: 'Free Trial' },
            {
                type: 'stats', items: [
                    { value: '25K+', label: 'Students' }, { value: '200+', label: 'Courses' },
                    { value: '95%', label: 'Completion Rate' }, { value: '4.9★', label: 'Rating' },
                ]
            },
            {
                type: 'features', heading: 'Why Students Choose Us', items: [
                    { icon: 'graduation-cap', title: 'Expert Instructors', desc: 'Learn from industry professionals with real-world experience at top companies.' },
                    { icon: 'smartphone', title: 'Learn Anywhere', desc: 'Access courses on any device. Study at your own pace, on your own schedule.' },
                    { icon: 'award', title: 'Certified Programs', desc: 'Earn industry-recognized certificates that boost your career advancement.' },
                    { icon: 'users', title: 'Community', desc: 'Join a vibrant community of learners, mentors, and career coaches.' },
                ]
            },
            {
                type: 'testimonials', heading: 'Student Success Stories', items: [
                    { text: 'BrightPath helped me transition from marketing to software engineering in just 6 months. The program is incredibly well-structured.', author: 'Amanda Torres', role: 'Software Engineer at Google' },
                    { text: 'The mentorship and project-based learning approach made all the difference. I landed my dream job within 2 weeks of graduating.', author: 'Raj Patel', role: 'Data Scientist at Meta' },
                ]
            },
            { type: 'cta', heading: 'Start Learning Today', sub: 'Your future self will thank you. Enroll now and get your first month free.', cta: 'Enroll Now' },
        ]
    }),

    creative: (name, colors) => ({
        title: name || 'Pixel & Frame Studio',
        nav: ['Home', 'Portfolio', 'Services', 'About', 'Process', 'Contact'],
        sections: [
            { type: 'hero', heading: `We Craft Digital Experiences`, sub: `${name || 'Pixel & Frame Studio'} — Award-winning design studio specializing in brand identity, web design, and digital experiences that captivate and convert.`, cta: 'View Our Work', ctaSecondary: 'Start a Project' },
            { type: 'gallery', heading: 'Selected Works' },
            {
                type: 'features', heading: 'Our Services', items: [
                    { icon: 'palette', title: 'Brand Identity', desc: 'Logo design, brand guidelines, and visual identity systems that tell your story.' },
                    { icon: 'laptop', title: 'Web Design', desc: 'Beautiful, responsive websites that drive engagement and conversions.' },
                    { icon: 'smartphone', title: 'App Design', desc: 'Intuitive mobile and web applications with exceptional user experiences.' },
                    { icon: 'video', title: 'Motion Design', desc: 'Animations and visual effects that bring your brand to life.' },
                ]
            },
            {
                type: 'testimonials', heading: 'Client Love', items: [
                    { text: 'Working with Pixel & Frame was transformative. They didn\'t just redesign our website — they reimagined our entire brand presence.', author: 'Lisa Park', role: 'CEO, Lumina Co.' },
                    { text: 'Their design thinking approach consistently delivers results that exceed expectations. A true creative partner.', author: 'Tom Richards', role: 'CMO, Verde Group' },
                ]
            },
            { type: 'cta', heading: 'Let\'s Create Something Amazing', sub: 'Have a project in mind? We\'d love to hear about it.', cta: 'Start a Conversation' },
        ]
    }),

    ecommerce: (name, colors) => ({
        title: name || 'LUXE Collective',
        nav: ['Home', 'Shop', 'Collections', 'About', 'Reviews', 'Contact'],
        sections: [
            { type: 'hero', heading: `Discover ${name || 'LUXE Collective'}`, sub: 'Premium, sustainably crafted pieces designed for the modern individual. Every item tells a story of quality craftsmanship and conscious design.', cta: 'Shop Now', ctaSecondary: 'New Arrivals' },
            {
                type: 'features', heading: 'Why LUXE', items: [
                    { icon: 'sparkles', title: 'Premium Quality', desc: 'Handcrafted from the finest materials sourced from ethical suppliers worldwide.' },
                    { icon: 'leaf', title: 'Sustainably Made', desc: 'Eco-conscious production with carbon-neutral shipping and recyclable packaging.' },
                    { icon: 'truck', title: 'Free Shipping', desc: 'Complimentary express shipping on all orders over $75, worldwide delivery.' },
                    { icon: 'gem', title: 'Limited Editions', desc: 'Exclusive drops and limited-run collections you won\'t find anywhere else.' },
                ]
            },
            {
                type: 'products', heading: 'Bestsellers', items: [
                    { name: 'Heritage Leather Bag', price: '$295', originalPrice: '$350', tag: 'Best Seller' },
                    { name: 'Cashmere Overcoat', price: '$420', tag: 'New' },
                    { name: 'Silk Blend Scarf', price: '$95', tag: 'Limited' },
                    { name: 'Canvas Weekender', price: '$185', tag: 'Popular' },
                ]
            },
            {
                type: 'testimonials', heading: 'Customer Stories', items: [
                    { text: 'The quality is unmatched. My Heritage bag has become my everyday companion and still looks brand new after a year.', author: 'Claire M.', role: 'Verified Buyer' },
                    { text: 'Beautifully packaged and even better in person. LUXE is my go-to for gifts and self-care purchases.', author: 'Jordan K.', role: 'Verified Buyer' },
                ]
            },
            { type: 'cta', heading: 'Join the LUXE Club', sub: 'Sign up for early access to new collections, exclusive offers, and 15% off your first order.', cta: 'Sign Up Now' },
        ]
    }),

    healthcare: (name, colors) => ({
        title: name || 'Vitalis Health',
        nav: ['Home', 'Services', 'Providers', 'About', 'Appointments', 'Contact'],
        sections: [
            { type: 'hero', heading: `Your Health, Our Priority`, sub: `${name || 'Vitalis Health'} provides comprehensive, patient-centered healthcare with compassion and expertise. Experience modern medicine that puts you first.`, cta: 'Book Appointment', ctaSecondary: 'Our Services' },
            {
                type: 'stats', items: [
                    { value: '50K+', label: 'Patients Served' }, { value: '30+', label: 'Specialists' },
                    { value: '15+', label: 'Years Experience' }, { value: '4.9★', label: 'Patient Rating' },
                ]
            },
            {
                type: 'features', heading: 'Our Services', items: [
                    { icon: 'stethoscope', title: 'Primary Care', desc: 'Comprehensive preventive care and wellness checkups for the whole family.' },
                    { icon: 'activity', title: 'Specialized Care', desc: 'Advanced medical treatments from routine procedures to comprehensive therapies.' },
                    { icon: 'brain', title: 'Mental Health', desc: 'Supportive therapy and counseling with licensed mental health professionals.' },
                    { icon: 'heart', title: 'Cardiology', desc: 'Expert cardiac care with state-of-the-art diagnostic and treatment options.' },
                ]
            },
            {
                type: 'testimonials', heading: 'Patient Stories', items: [
                    { text: 'The care team at Vitalis made me feel heard and valued. Their thorough approach caught an issue early that other clinics missed.', author: 'Robert J.', role: 'Patient' },
                    { text: 'Scheduling is easy, wait times are minimal, and the staff is incredibly friendly. Best healthcare experience I\'ve ever had.', author: 'Priya K.', role: 'Patient' },
                ]
            },
            { type: 'cta', heading: 'Schedule Your Visit', sub: 'Your journey to better health starts with a single step. Book your appointment today.', cta: 'Book an Appointment' },
        ]
    }),

    professional: (name, colors) => ({
        title: name || 'Sterling & Associates',
        nav: ['Home', 'Practice Areas', 'Our Team', 'About', 'Testimonials', 'Contact'],
        sections: [
            { type: 'hero', heading: `Excellence in Every Engagement`, sub: `${name || 'Sterling & Associates'} — Trusted advisors delivering strategic counsel and results-driven solutions for businesses and individuals since 2005.`, cta: 'Schedule Consultation', ctaSecondary: 'Our Expertise' },
            {
                type: 'stats', items: [
                    { value: '$2B+', label: 'Cases Won' }, { value: '500+', label: 'Clients Served' },
                    { value: '20+', label: 'Years Experience' }, { value: '98%', label: 'Success Rate' },
                ]
            },
            {
                type: 'features', heading: 'Practice Areas', items: [
                    { icon: 'scale', title: 'Corporate Law', desc: 'M&A, governance, compliance, and strategic legal counsel for growing businesses.' },
                    { icon: 'building', title: 'Real Estate', desc: 'Commercial and residential transactions, development, and property disputes.' },
                    { icon: 'trending-up', title: 'Financial Advisory', desc: 'Wealth management, tax planning, and investment strategy for high-net-worth clients.' },
                    { icon: 'handshake', title: 'Employment Law', desc: 'Workplace policies, dispute resolution, and employment contract negotiations.' },
                ]
            },
            {
                type: 'testimonials', heading: 'Client Testimonials', items: [
                    { text: 'Sterling handled our company\'s acquisition flawlessly. Their attention to detail and strategic thinking saved us millions.', author: 'Margaret W.', role: 'CEO, Horizon Industries' },
                    { text: 'Professional, responsive, and genuinely invested in our success. They\'re more than lawyers — they\'re trusted partners.', author: 'Richard H.', role: 'Founder, Atlas Capital' },
                ]
            },
            { type: 'cta', heading: 'Let\'s Discuss Your Needs', sub: 'Schedule a confidential consultation with our team of experts.', cta: 'Book a Consultation' },
        ]
    }),

    general: (name, colors) => ({
        title: name || 'Your Website',
        nav: ['Home', 'About', 'Services', 'Portfolio', 'Contact'],
        sections: [
            { type: 'hero', heading: `Welcome to ${name || 'Your Website'}`, sub: 'We create exceptional experiences that drive results. Discover how we can help you achieve your goals and transform your vision into reality.', cta: 'Get Started', ctaSecondary: 'Learn More' },
            {
                type: 'features', heading: 'What We Offer', items: [
                    { icon: 'rocket', title: 'Innovation', desc: 'Cutting-edge solutions that keep you ahead of the competition.' },
                    { icon: 'target', title: 'Strategy', desc: 'Data-driven approaches tailored to your unique objectives.' },
                    { icon: 'lightbulb', title: 'Creativity', desc: 'Fresh ideas and unique perspectives that make you stand out.' },
                    { icon: 'handshake', title: 'Partnership', desc: 'Dedicated collaboration from concept to completion and beyond.' },
                ]
            },
            {
                type: 'testimonials', heading: 'What People Say', items: [
                    { text: 'Working with this team was transformative. They delivered beyond our expectations and then some.', author: 'Alex Thompson', role: 'CEO' },
                    { text: 'Professional, creative, and incredibly thorough. Highly recommend to anyone looking for quality work.', author: 'Jordan Lee', role: 'Marketing Director' },
                ]
            },
            { type: 'cta', heading: 'Ready to Get Started?', sub: 'Let\'s work together to bring your vision to life. Reach out today for a free consultation.', cta: 'Contact Us' },
        ]
    }),
};

function buildSectionHTML(section, colors, index) {
    const c = colors;
    const delay = index * 0.15;

    switch (section.type) {
        case 'hero':
            return `
    <section class="hero" style="position:relative;min-height:90vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:120px 24px 80px;overflow:hidden;">
      <div class="hero-bg" style="position:absolute;inset:0;background:radial-gradient(ellipse at 30% 20%, ${c.primary}25 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, ${c.accent}15 0%, transparent 50%);z-index:0;"></div>
      <div class="hero-grid" style="position:absolute;inset:0;background-image:linear-gradient(${c.primary}08 1px, transparent 1px), linear-gradient(90deg, ${c.primary}08 1px, transparent 1px);background-size:64px 64px;z-index:0;"></div>
      <div style="position:relative;z-index:1;max-width:800px;animation:fadeUp 1s ease both;">
        <div style="display:inline-block;padding:6px 16px;border-radius:99px;background:${c.primary}15;border:1px solid ${c.primary}30;font-size:13px;color:${c.primary};margin-bottom:24px;font-weight:500;display:inline-flex;align-items:center;gap:6px;"><i data-lucide="sparkles" style="width:14px;height:14px;"></i> Welcome — Let's build something great</div>
        <h1 style="font-size:clamp(36px,6vw,64px);font-weight:900;line-height:1.08;margin-bottom:24px;background:linear-gradient(135deg,${c.text},${c.primary});-webkit-background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:-1.5px;">${section.heading}</h1>
        <p style="font-size:clamp(16px,2vw,20px);color:${c.textMuted};line-height:1.7;max-width:600px;margin:0 auto 40px;">${section.sub}</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <a href="#" class="btn-primary" style="padding:14px 32px;border-radius:12px;background:linear-gradient(135deg,${c.primary},${c.secondary});color:white;font-weight:700;font-size:15px;text-decoration:none;box-shadow:0 4px 24px ${c.primary}40;transition:all 0.3s;">${section.cta}</a>
          ${section.ctaSecondary ? `<a href="#" style="padding:14px 32px;border-radius:12px;background:${c.bgCard};border:1px solid ${c.primary}30;color:${c.text};font-weight:600;font-size:15px;text-decoration:none;transition:all 0.3s;">${section.ctaSecondary}</a>` : ''}
        </div>
      </div>
    </section>`;

        case 'stats':
            return `
    <section style="padding:60px 24px;border-top:1px solid ${c.primary}10;border-bottom:1px solid ${c.primary}10;background:${c.bgCard};">
      <div style="max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(${section.items.length}, 1fr);gap:32px;text-align:center;">
        ${section.items.map((s, i) => `
        <div style="animation:fadeUp 0.6s ease ${0.1 * i}s both;">
          <div style="font-size:clamp(32px,4vw,48px);font-weight:900;background:linear-gradient(135deg,${c.primary},${c.accent});-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1.1;">${s.value}</div>
          <div style="font-size:14px;color:${c.textMuted};margin-top:4px;font-weight:500;">${s.label}</div>
        </div>`).join('')}
      </div>
    </section>`;

        case 'features':
            return `
    <section style="padding:100px 24px;background:${c.bg};">
      <div style="max-width:1100px;margin:0 auto;">
        <h2 style="font-size:clamp(28px,4vw,40px);font-weight:800;text-align:center;margin-bottom:16px;color:${c.text};letter-spacing:-0.5px;">${section.heading}</h2>
        <p style="text-align:center;color:${c.textMuted};max-width:600px;margin:0 auto 56px;font-size:16px;line-height:1.6;">Discover what makes us the preferred choice for thousands of satisfied clients.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));gap:24px;">
          ${section.items.map((f, i) => `
          <div style="background:${c.bgCard};border:1px solid ${c.primary}12;border-radius:16px;padding:32px;transition:all 0.3s;animation:fadeUp 0.6s ease ${0.1 * i}s both;" onmouseover="this.style.borderColor='${c.primary}40';this.style.transform='translateY(-4px)';this.style.boxShadow='0 8px 32px ${c.primary}15'" onmouseout="this.style.borderColor='${c.primary}12';this.style.transform='translateY(0)';this.style.boxShadow='none'">
            <div style="width:48px;height:48px;border-radius:12px;background:${c.primary}12;color:${c.primary};display:flex;align-items:center;justify-content:center;margin-bottom:16px;"><i data-lucide="${f.icon}"></i></div>
            <h3 style="font-size:18px;font-weight:700;margin-bottom:8px;color:${c.text};">${f.title}</h3>
            <p style="font-size:14px;color:${c.textMuted};line-height:1.7;">${f.desc}</p>
          </div>`).join('')}
        </div>
      </div>
    </section>`;

        case 'menu':
            return `
    <section style="padding:100px 24px;background:${c.bgCard};">
      <div style="max-width:800px;margin:0 auto;">
        <h2 style="font-size:clamp(28px,4vw,40px);font-weight:800;text-align:center;margin-bottom:56px;color:${c.text};">${section.heading}</h2>
        ${section.items.map((m, i) => `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;padding:24px 0;border-bottom:1px solid ${c.primary}10;animation:fadeUp 0.5s ease ${0.1 * i}s both;">
          <div style="flex:1;">
            <h3 style="font-size:18px;font-weight:700;color:${c.text};margin-bottom:4px;">${m.name}</h3>
            <p style="font-size:14px;color:${c.textMuted};">${m.desc}</p>
          </div>
          <div style="font-size:20px;font-weight:800;color:${c.primary};margin-left:24px;white-space:nowrap;">${m.price}</div>
        </div>`).join('')}
      </div>
    </section>`;

        case 'pricing':
            return `
    <section style="padding:100px 24px;background:${c.bgCard};">
      <div style="max-width:1100px;margin:0 auto;">
        <h2 style="font-size:clamp(28px,4vw,40px);font-weight:800;text-align:center;margin-bottom:16px;color:${c.text};">${section.heading}</h2>
        <p style="text-align:center;color:${c.textMuted};max-width:500px;margin:0 auto 56px;font-size:16px;">Choose the plan that's right for you. All plans include a 14-day free trial.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:24px;">
          ${section.items.map((p, i) => `
          <div style="background:${p.featured ? `linear-gradient(135deg,${c.primary}08,${c.accent}05)` : c.bg};border:${p.featured ? `2px solid ${c.primary}` : `1px solid ${c.primary}15`};border-radius:20px;padding:36px;text-align:center;position:relative;transition:all 0.3s;animation:fadeUp 0.6s ease ${0.1 * i}s both;">
            ${p.featured ? `<div style="position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,${c.primary},${c.secondary});color:white;padding:4px 16px;border-radius:99px;font-size:12px;font-weight:700;">MOST POPULAR</div>` : ''}
            <h3 style="font-size:20px;font-weight:700;color:${c.text};margin-bottom:4px;">${p.name}</h3>
            <p style="font-size:13px;color:${c.textMuted};margin-bottom:16px;">${p.desc}</p>
            <div style="font-size:42px;font-weight:900;color:${c.text};margin-bottom:4px;">${p.price}<span style="font-size:16px;color:${c.textMuted};font-weight:400;">${p.period}</span></div>
            <ul style="list-style:none;padding:0;margin:24px 0;text-align:left;">
              ${(p.features || []).map(f => `<li style="padding:8px 0;border-bottom:1px solid ${c.primary}08;font-size:14px;color:${c.textMuted};display:flex;align-items:center;gap:8px;"><i data-lucide="check" style="width:16px;height:16px;color:${c.primary};"></i>${f}</li>`).join('')}
            </ul>
            <a href="#" style="display:block;padding:12px;border-radius:12px;background:${p.featured ? `linear-gradient(135deg,${c.primary},${c.secondary})` : c.bgCard};border:1px solid ${c.primary}30;color:${p.featured ? 'white' : c.text};font-weight:700;font-size:14px;text-decoration:none;transition:all 0.3s;">Get Started</a>
          </div>`).join('')}
        </div>
      </div>
    </section>`;

        case 'products':
            return `
    <section style="padding:100px 24px;background:${c.bg};">
      <div style="max-width:1100px;margin:0 auto;">
        <h2 style="font-size:clamp(28px,4vw,40px);font-weight:800;text-align:center;margin-bottom:56px;color:${c.text};">${section.heading}</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:24px;">
          ${section.items.map((p, i) => `
          <div style="background:${c.bgCard};border:1px solid ${c.primary}12;border-radius:16px;overflow:hidden;transition:all 0.3s;animation:fadeUp 0.6s ease ${0.1 * i}s both;" onmouseover="this.style.transform='translateY(-4px)';this.style.boxShadow='0 8px 32px ${c.primary}15'" onmouseout="this.style.transform='translateY(0)';this.style.boxShadow='none'">
            <div style="aspect-ratio:1;background:linear-gradient(135deg,${c.primary}15,${c.accent}10);color:${c.primary};display:flex;align-items:center;justify-content:center;position:relative;">
              <i data-lucide="shopping-bag" style="width:48px;height:48px;stroke-width:1.5;"></i>
              ${p.tag ? `<span style="position:absolute;top:12px;left:12px;background:${c.primary};color:white;padding:4px 10px;border-radius:6px;font-size:11px;font-weight:700;">${p.tag}</span>` : ''}
            </div>
            <div style="padding:20px;">
              <h3 style="font-size:16px;font-weight:700;color:${c.text};margin-bottom:8px;">${p.name}</h3>
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-size:18px;font-weight:800;color:${c.primary};">${p.price}</span>
                ${p.originalPrice ? `<span style="font-size:14px;color:${c.textMuted};text-decoration:line-through;">${p.originalPrice}</span>` : ''}
              </div>
              <a href="#" style="display:block;margin-top:12px;padding:10px;border-radius:8px;background:${c.primary}10;border:1px solid ${c.primary}25;color:${c.primary};font-weight:600;font-size:13px;text-decoration:none;text-align:center;transition:all 0.3s;">Add to Cart</a>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </section>`;

        case 'gallery':
            return `
    <section style="padding:100px 24px;background:${c.bgCard};">
      <div style="max-width:1100px;margin:0 auto;">
        <h2 style="font-size:clamp(28px,4vw,40px);font-weight:800;text-align:center;margin-bottom:56px;color:${c.text};">${section.heading}</h2>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,200px);gap:16px;">
          ${[0, 1, 2, 3, 4, 5].map(i => `
          <div style="background:linear-gradient(135deg,${['hsl(240,20%,18%)', 'hsl(260,20%,18%)', 'hsl(200,20%,18%)', 'hsl(280,20%,18%)', 'hsl(220,20%,18%)', 'hsl(300,20%,18%)'][i]}, ${['hsl(240,20%,22%)', 'hsl(260,20%,22%)', 'hsl(200,20%,22%)', 'hsl(280,20%,22%)', 'hsl(220,20%,22%)', 'hsl(300,20%,22%)'][i]});border-radius:12px;display:flex;align-items:center;justify-content:center;color:${c.primary};transition:all 0.3s;${i === 0 ? 'grid-row:span 2;' : ''}animation:fadeUp 0.6s ease ${0.1 * i}s both;" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
            <i data-lucide="${['image', 'camera', 'palette', 'sparkles', 'star', 'award'][i]}" style="width:48px;height:48px;stroke-width:1.5;"></i>
          </div>`).join('')}
        </div>
      </div>
    </section>`;

        case 'testimonials':
            return `
    <section style="padding:100px 24px;background:${c.bg};">
      <div style="max-width:1100px;margin:0 auto;">
        <h2 style="font-size:clamp(28px,4vw,40px);font-weight:800;text-align:center;margin-bottom:56px;color:${c.text};">${section.heading}</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:24px;">
          ${section.items.map((t, i) => `
          <div style="background:${c.bgCard};border:1px solid ${c.primary}12;border-radius:16px;padding:32px;position:relative;animation:fadeUp 0.6s ease ${0.1 * i}s both;">
            <div style="color:${c.primary}30;position:absolute;top:24px;right:24px;"><i data-lucide="quote" style="width:32px;height:32px;fill:currentColor;"></i></div>
            <div style="color:${c.primary};margin-bottom:12px;display:flex;gap:2px;">
                ${[...Array(5)].map(() => `<i data-lucide="star" style="width:14px;height:14px;fill:currentColor;"></i>`).join('')}
            </div>
            <p style="font-size:15px;color:${c.textMuted};line-height:1.7;margin-bottom:20px;font-style:italic;">"${t.text}"</p>
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,${c.primary}30,${c.accent}20);display:flex;align-items:center;justify-content:center;font-weight:700;color:${c.primary};font-size:14px;">${t.author.charAt(0)}</div>
              <div>
                <div style="font-weight:700;font-size:14px;color:${c.text};">${t.author}</div>
                <div style="font-size:12px;color:${c.textMuted};">${t.role}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </section>`;

        case 'cta':
            return `
    <section style="padding:100px 24px;background:linear-gradient(135deg,${c.primary}10,${c.accent}08);position:relative;overflow:hidden;">
      <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,${c.primary}15,transparent 70%);"></div>
      <div style="max-width:700px;margin:0 auto;text-align:center;position:relative;z-index:1;">
        <h2 style="font-size:clamp(28px,4vw,44px);font-weight:800;margin-bottom:16px;color:${c.text};letter-spacing:-0.5px;">${section.heading}</h2>
        <p style="font-size:17px;color:${c.textMuted};line-height:1.7;margin-bottom:36px;">${section.sub}</p>
        <a href="#" style="display:inline-block;padding:16px 40px;border-radius:14px;background:linear-gradient(135deg,${c.primary},${c.secondary});color:white;font-weight:700;font-size:16px;text-decoration:none;box-shadow:0 4px 24px ${c.primary}40;transition:all 0.3s;">${section.cta}</a>
      </div>
    </section>`;

        case 'contact':
            return `
    <section style="padding:100px 24px;background:${c.bgCard};">
      <div style="max-width:1100px;margin:0 auto;">
        <h2 style="font-size:clamp(28px,4vw,40px);font-weight:800;text-align:center;margin-bottom:56px;color:${c.text};">${section.heading}</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:32px;text-align:center;">
          ${[
                    { icon: 'map-pin', label: 'Address', value: section.address },
                    { icon: 'phone', label: 'Phone', value: section.phone },
                    { icon: 'mail', label: 'Email', value: section.email },
                    ...(section.hours ? [{ icon: 'clock', label: 'Hours', value: section.hours }] : [])
                ].map((c2, i) => `
          <div style="animation:fadeUp 0.6s ease ${0.1 * i}s both;">
            <div style="margin-bottom:12px;color:${c.primary};display:flex;justify-content:center;"><i data-lucide="${c2.icon}" style="width:32px;height:32px;stroke-width:1.5;"></i></div>
            <div style="font-size:12px;color:${c.textMuted};text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">${c2.label}</div>
            <div style="font-size:14px;color:${c.text};font-weight:500;">${c2.value}</div>
          </div>`).join('')}
        </div>
      </div>
    </section>`;

        default:
            return '';
    }
}

export function generateFullWebsite(prompt, history = []) {
    const type = detectBusinessType(prompt);
    const details = extractDetails(prompt);
    
    // Determine the color scheme based on user hint or industry default
    const defaultThemeColors = COLOR_SCHEMES[type] || COLOR_SCHEMES.default;
    const colors = details.colorHint ? (COLOR_SCHEMES[details.colorHint] || defaultThemeColors) : defaultThemeColors;
    
    const templateFn = WEBSITE_TEMPLATES[type] || WEBSITE_TEMPLATES.general;
    const data = templateFn(details.businessName, colors);

    const isModification = history.length > 0 && (
        prompt.toLowerCase().includes('change') ||
        prompt.toLowerCase().includes('update') ||
        prompt.toLowerCase().includes('modify') ||
        prompt.toLowerCase().includes('make') ||
        prompt.toLowerCase().includes('add') ||
        prompt.toLowerCase().includes('remove') ||
        prompt.toLowerCase().includes('different')
    );

    if (isModification && history.length > 0) {
        const lastBizType = history[history.length - 1]?.businessType || type;
        const rebuildFn = WEBSITE_TEMPLATES[lastBizType] || WEBSITE_TEMPLATES.general;
        const fallbackThemeColors = COLOR_SCHEMES[lastBizType] || COLOR_SCHEMES.default;
        const newColors = details.colorHint ? (COLOR_SCHEMES[details.colorHint] || fallbackThemeColors) : colors;
        const newData = rebuildFn(details.businessName || history[history.length - 1]?.businessName, newColors);
        return buildHTML(newData, newColors, lastBizType);
    }

    return buildHTML(data, colors, type);
}

function buildHTML(data, colors, businessType) {
    const c = colors;
    const sectionsHTML = data.sections.map((s, i) => buildSectionHTML(s, c, i)).join('\n');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.title}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      font-family: 'Inter', -apple-system, sans-serif;
      background: ${c.bg};
      color: ${c.text};
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }
    h1, h2, h3, h4 { font-family: 'Outfit', 'Inter', sans-serif; }
    a { transition: all 0.3s; }
    a:hover { opacity: 0.85; }
    .lucide { width: 24px; height: 24px; stroke-width: 2; }

    /* Navigation */
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: ${c.bg}ee;
      backdrop-filter: blur(20px);
      border-bottom: 1px solid ${c.primary}12;
      padding: 0 24px;
      transition: all 0.3s;
    }
    nav .nav-inner {
      max-width: 1200px; margin: 0 auto;
      display: flex; align-items: center; justify-content: space-between;
      height: 64px;
    }
    nav .logo {
      font-family: 'Outfit', sans-serif;
      font-size: 22px; font-weight: 800;
      background: linear-gradient(135deg, ${c.primary}, ${c.accent});
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    nav .nav-links { display: flex; gap: 28px; list-style: none; }
    nav .nav-links a {
      font-size: 14px; font-weight: 500; color: ${c.textMuted};
      text-decoration: none; transition: color 0.2s;
    }
    nav .nav-links a:hover { color: ${c.primary}; opacity: 1; }
    nav .nav-cta {
      padding: 8px 20px; border-radius: 8px;
      background: linear-gradient(135deg, ${c.primary}, ${c.secondary});
      color: white; font-weight: 600; font-size: 13px;
      text-decoration: none; border: none; cursor: pointer;
    }

    /* Footer */
    footer {
      padding: 60px 24px 32px;
      background: ${c.bgCard};
      border-top: 1px solid ${c.primary}12;
    }
    footer .footer-inner {
      max-width: 1100px; margin: 0 auto;
      display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 24px;
    }
    footer .footer-logo {
      font-family: 'Outfit', sans-serif;
      font-size: 20px; font-weight: 800;
      background: linear-gradient(135deg, ${c.primary}, ${c.accent});
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    footer .footer-links { display: flex; gap: 24px; list-style: none; }
    footer .footer-links a { font-size: 13px; color: ${c.textMuted}; text-decoration: none; }
    footer .footer-links a:hover { color: ${c.primary}; }
    footer .footer-copy { width: 100%; text-align: center; padding-top: 32px; margin-top: 32px; border-top: 1px solid ${c.primary}10; font-size: 13px; color: ${c.textMuted}; }

    /* Animations */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    /* Responsive */
    @media (max-width: 768px) {
      nav .nav-links { display: none; }
      .hero h1 { font-size: 32px !important; }
      section { padding: 60px 16px !important; }
    }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: ${c.bg}; }
    ::-webkit-scrollbar-thumb { background: ${c.primary}30; border-radius: 3px; }
  </style>
</head>
<body>
  <nav>
    <div class="nav-inner">
      <div class="logo">${data.title}</div>
      <ul class="nav-links">
        ${data.nav.map(n => `<li><a href="#">${n}</a></li>`).join('\n        ')}
      </ul>
      <a href="#" class="nav-cta">${data.nav[data.nav.length - 1] || 'Get Started'}</a>
    </div>
  </nav>

${sectionsHTML}

  <footer>
    <div class="footer-inner">
      <div class="footer-logo">${data.title}</div>
      <ul class="footer-links">
        ${data.nav.map(n => `<li><a href="#">${n}</a></li>`).join('\n        ')}
      </ul>
      <div class="footer-copy">© ${new Date().getFullYear()} ${data.title}. All rights reserved. Built with TenantFlow AI.</div>
    </div>
  </footer>

  <script>
    // Initialize Lucide Icons
    lucide.createIcons();

    // Scroll-triggered animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('section > div > div, section > div').forEach(el => {
      observer.observe(el);
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
      const nav = document.querySelector('nav');
      if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
      } else {
        nav.style.boxShadow = 'none';
      }
    });
  </script>
</body>
</html>`;

    return { html, businessType, businessName: data.title, colors };
}