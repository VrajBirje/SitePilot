import { authenticateUser, createSession, deleteSession, getCurrentUser } from '../lib/auth';
import {
  getWebsites, getWebsite, addWebsite, updateWebsite, deleteWebsite as removeWebsite,
  getPages, getPage, addPage, updatePage, deletePage as removePage,
  getTenant, updateTenant, addTenant, deleteTenant as removeTenant,
  addUser, getSubscription, updateSubscription as updateSub,
  getPlan, addDeployment, addVersion, addActivity, addTenant as createTenantInStore,
  PLANS,
} from '../lib/store';
import { hasPermission } from '../lib/rbac';
import { generateLayout, generateComponent, suggestSEO, checkAccessibility, BUSINESS_TYPES } from '../lib/ai-engine';
import { generateFullWebsite } from '../lib/ai-website-generator';

// ─── Auth Services ───────────────────────────────────────────────────────────

export function loginUser(email, password) {
  if (!email || !password) return { ok: false, error: 'Email and password are required' };
  const user = authenticateUser(email, password);
  if (!user) return { ok: false, error: 'Invalid email or password' };
  createSession(user.id);
  return { ok: true, user: { id: user.id, name: user.name, email: user.email, role: user.role, tenantId: user.tenantId } };
}

export function logoutUser() {
  deleteSession();
  return { ok: true };
}

export async function fetchCurrentUser() {
  const user = getCurrentUser();
  return { user: user || null };
}

// ─── Website Services ────────────────────────────────────────────────────────

export function fetchWebsites() {
  const user = getCurrentUser();
  if (!user) return { error: 'Unauthorized', websites: [] };
  const websites = getWebsites(user.tenantId);
  const withPageCounts = websites.map(w => ({ ...w, pageCount: getPages(w.id).length }));
  return { websites: withPageCounts };
}

export function createWebsite({ name, slug }) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };
  if (!hasPermission(user.role, 'create_website')) return { ok: false, error: 'Forbidden' };

  const tenant = getTenant(user.tenantId);
  const plan = getPlan(tenant.plan);
  const currentSites = getWebsites(user.tenantId);

  if (currentSites.length >= plan.limits.websites) {
    return { ok: false, error: `Website limit reached (${plan.limits.websites}). Upgrade your plan.` };
  }

  const now = new Date().toISOString();
  const siteId = 'site-' + Math.random().toString(36).substring(2, 8);
  const pageId = 'page-' + Math.random().toString(36).substring(2, 8);

  const website = addWebsite({
    id: siteId, tenantId: user.tenantId, name, slug: slug || name.toLowerCase().replace(/\s+/g, '-'), status: 'draft',
    domain: { subdomain: `${tenant.slug}-${slug || 'site'}.tenantflow.app`, custom: null, verified: false, ssl: false },
    createdAt: now, updatedAt: now, publishedAt: null,
    settings: { favicon: '', language: 'en', seo: { title: name, description: `Welcome to ${name}` } },
  });

  addPage({
    id: pageId, websiteId: siteId, title: 'Home', slug: '/', status: 'draft', version: 1,
    components: [
      { id: 'c1', type: 'hero', props: { title: `Welcome to ${name}`, subtitle: 'Start building your site', buttonText: 'Get Started', buttonLink: '#', backgroundStyle: 'gradient' } },
      { id: 'c2', type: 'footer', props: { companyName: tenant.name, tagline: name, links: ['Home'] } },
    ],
    createdAt: now, updatedAt: now,
  });

  return { ok: true, website };
}

export function modifyWebsite(id, data) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };
  const website = updateWebsite(id, { ...data, updatedAt: new Date().toISOString() });
  return { ok: true, website };
}

export function removeWebsiteById(id) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };
  if (!hasPermission(user.role, 'delete_website')) return { ok: false, error: 'Forbidden' };
  removeWebsite(id);
  return { ok: true };
}

// ─── Page Services ───────────────────────────────────────────────────────────

export function fetchPages(websiteId) {
  const user = getCurrentUser();
  if (!user) return { error: 'Unauthorized', pages: [] };
  const pages = getPages(websiteId);
  return { pages };
}

export function createPage({ websiteId, title, slug, components }) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };
  if (!hasPermission(user.role, 'create_page')) return { ok: false, error: 'Forbidden' };

  const website = getWebsite(websiteId);
  if (!website || website.tenantId !== user.tenantId) return { ok: false, error: 'Website not found' };

  const tenant = getTenant(user.tenantId);
  const plan = getPlan(tenant.plan);
  const currentPages = getPages(websiteId);
  if (currentPages.length >= plan.limits.pagesPerSite) {
    return { ok: false, error: `Page limit reached (${plan.limits.pagesPerSite}). Upgrade your plan.` };
  }

  const now = new Date().toISOString();
  const pageId = 'page-' + Math.random().toString(36).substring(2, 8);
  const page = addPage({ id: pageId, websiteId, title, slug: slug || '/' + title.toLowerCase().replace(/\s+/g, '-'), status: 'draft', version: 1, components: components || [], createdAt: now, updatedAt: now });
  addActivity({ id: 'act-' + Date.now(), tenantId: user.tenantId, userId: user.id, action: 'Created page', target: title, timestamp: now });
  return { ok: true, page };
}

export function modifyPage(id, data) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };
  if (!hasPermission(user.role, 'edit_content')) return { ok: false, error: 'Forbidden' };

  const page = updatePage(id, { ...data, updatedAt: new Date().toISOString() });
  if (data.components) {
    addVersion({ id: 'ver-' + Date.now(), pageId: id, version: page.version, components: data.components, createdBy: user.id, createdAt: new Date().toISOString(), message: data.versionMessage || 'Updated page content' });
    page.version = (page.version || 1) + 1;
    addActivity({ id: 'act-' + Date.now(), tenantId: user.tenantId, userId: user.id, action: 'Edited page', target: page.title, timestamp: new Date().toISOString() });
  }
  return { ok: true, page };
}

export function removePageById(id) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };
  if (!hasPermission(user.role, 'delete_page')) return { ok: false, error: 'Forbidden' };
  removePage(id);
  return { ok: true };
}

// ─── Tenant Services ─────────────────────────────────────────────────────────

export function registerTenant({ name, slug, plan, ownerName, ownerEmail, ownerPassword }) {
  if (!name || !slug || !ownerEmail) return { ok: false, error: 'Missing required fields' };

  const tenantId = 'tenant-' + Math.random().toString(36).substring(2, 8);
  const userId = 'user-' + Math.random().toString(36).substring(2, 8);
  const siteId = 'site-' + Math.random().toString(36).substring(2, 8);
  const pageId = 'page-' + Math.random().toString(36).substring(2, 8);
  const now = new Date().toISOString();

  addTenant({
    id: tenantId, name, slug, plan: plan || 'free', status: 'active',
    branding: { primaryColor: '#8b5cf6', secondaryColor: '#6d28d9', accentColor: '#06b6d4', backgroundColor: '#1a1a2e', fontHeading: 'Outfit', fontBody: 'Inter', logo: null },
    createdAt: now, updatedAt: now, usage: { storage: 0, aiGenerations: 0, bandwidth: 0 },
  });

  addUser({ id: userId, tenantId, name: ownerName || 'Owner', email: ownerEmail, password: ownerPassword || 'demo123', role: 'owner', avatar: null, lastLogin: now });

  const websiteName = name + ' Website';
  addWebsite({
    id: siteId, tenantId, name: websiteName, slug: 'main', status: 'draft',
    domain: { subdomain: slug + '.tenantflow.app', custom: null, verified: false, ssl: false },
    createdAt: now, updatedAt: now, publishedAt: null,
    settings: { favicon: '', language: 'en', seo: { title: websiteName, description: `Welcome to ${name}` } },
  });

  addPage({
    id: pageId, websiteId: siteId, title: 'Home', slug: '/', status: 'draft', version: 1,
    components: [
      { id: 'c1', type: 'hero', props: { title: `Welcome to ${name}`, subtitle: 'Your journey starts here', buttonText: 'Learn More', buttonLink: '#about', backgroundStyle: 'gradient' } },
      { id: 'c2', type: 'features', props: { title: 'What We Offer', items: [{ icon: '', title: 'Quality', desc: 'We deliver excellence in everything we do' }, { icon: '', title: 'Innovation', desc: 'Cutting-edge solutions for modern challenges' }, { icon: '', title: 'Trust', desc: 'Building lasting relationships with our clients' }] } },
      { id: 'c3', type: 'footer', props: { companyName: name, tagline: 'Building the future together', links: ['Home', 'About', 'Contact'] } },
    ],
    createdAt: now, updatedAt: now,
  });

  return { ok: true, loginEmail: ownerEmail };
}

export function modifyTenant(data) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };
  if (!hasPermission(user.role, 'manage_settings')) return { ok: false, error: 'Forbidden' };
  const tenant = updateTenant(user.tenantId, { ...data, updatedAt: new Date().toISOString() });
  return { ok: true, tenant };
}

// ─── Billing Services ────────────────────────────────────────────────────────

export function fetchBilling() {
  const user = getCurrentUser();
  if (!user) return { error: 'Unauthorized' };
  const sub = getSubscription(user.tenantId);
  return { subscription: sub };
}

export function changePlan({ action, planId, paymentMethod }) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };
  if (!hasPermission(user.role, 'manage_plan')) return { ok: false, error: 'Forbidden' };

  const now = new Date().toISOString();

  if (action === 'upgrade' || action === 'downgrade') {
    const newPlan = getPlan(planId);
    if (!newPlan) return { ok: false, error: 'Invalid plan' };

    updateTenant(user.tenantId, { plan: planId, updatedAt: now });
    const sub = getSubscription(user.tenantId);
    if (sub) {
      sub.planId = planId;
      sub.payments.unshift({ id: 'pay-' + Date.now(), amount: newPlan.price, date: now.split('T')[0], status: 'paid', method: paymentMethod || 'Card •••• 0000' });
    }
    addActivity({ id: 'act-' + Date.now(), tenantId: user.tenantId, userId: user.id, action: `${action === 'upgrade' ? 'Upgraded' : 'Downgraded'} plan`, target: newPlan.name, timestamp: now });
    return { ok: true, plan: newPlan };
  }

  return { ok: false, error: 'Unknown action' };
}

// ─── Deploy Services ─────────────────────────────────────────────────────────

export function deployWebsite(websiteId) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };
  if (!hasPermission(user.role, 'deploy_website')) return { ok: false, error: 'Forbidden' };

  const website = getWebsite(websiteId);
  if (!website || website.tenantId !== user.tenantId) return { ok: false, error: 'Website not found' };

  const now = new Date().toISOString();
  const deployId = 'deploy-' + Math.random().toString(36).substring(2, 8);
  const version = (website.deployVersion || 0) + 1;

  const deployment = addDeployment({
    id: deployId, websiteId, version, status: 'live',
    environment: 'production', createdBy: user.id,
    createdAt: now, duration: Math.floor(Math.random() * 15) + 5,
  });

  updateWebsite(websiteId, { status: 'published', publishedAt: now, deployVersion: version });
  addActivity({ id: 'act-' + Date.now(), tenantId: user.tenantId, userId: user.id, action: `Deployed v${version}`, target: website.name, timestamp: now });
  return { ok: true, deployment };
}

// ─── AI Services ─────────────────────────────────────────────────────────────

export function generateAILayout({ businessType, prompt }) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };

  const tenant = getTenant(user.tenantId);
  const plan = getPlan(tenant.plan);

  if (tenant.usage.aiGenerations >= plan.limits.aiGenerations) {
    return { ok: false, error: 'AI generation limit reached. Upgrade your plan for more.' };
  }

  const result = generateLayout(businessType, prompt, tenant.name);
  tenant.usage.aiGenerations += 1;
  return { ok: true, result, businessTypes: BUSINESS_TYPES, usage: { used: tenant.usage.aiGenerations, limit: plan.limits.aiGenerations } };
}

export function generateAIComponent({ componentType, context }) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };

  const tenant = getTenant(user.tenantId);
  const plan = getPlan(tenant.plan);

  if (tenant.usage.aiGenerations >= plan.limits.aiGenerations) {
    return { ok: false, error: 'AI generation limit reached.' };
  }

  const result = generateComponent(componentType, { ...context, businessName: tenant.name });
  tenant.usage.aiGenerations += 1;
  return { ok: true, result, usage: { used: tenant.usage.aiGenerations, limit: plan.limits.aiGenerations } };
}

export function generateAIWebsite(prompt, history = []) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };

  const tenant = getTenant(user.tenantId);
  const plan = getPlan(tenant.plan);

  if (tenant.usage.aiGenerations >= plan.limits.aiGenerations) {
    return { ok: false, error: 'AI generation limit reached. Upgrade your plan for more.' };
  }

  const result = generateFullWebsite(prompt, history);
  tenant.usage.aiGenerations += 1;

  return {
    ok: true,
    html: result.html,
    businessType: result.businessType,
    businessName: result.businessName,
    usage: { used: tenant.usage.aiGenerations, limit: plan.limits.aiGenerations },
  };
}

export function suggestAISEO(page) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Unauthorized' };
  const tenant = getTenant(user.tenantId);
  const result = suggestSEO(page, tenant.name);
  return { ok: true, result };
}

export function checkAIAccessibility(components) {
  const result = checkAccessibility(components);
  return { ok: true, result };
}
