/**
 * api.js — Frontend service layer that calls the real Node/Express backend.
 * All functions are async and return { ok, ...data } or { ok: false, error }.
 */

import http from '../lib/http';

// ─── Helpers ────────────────────────────────────────────────────────────────

/** Read the stored user object (includes tenantId). */
function getStoredUser() {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Read the stored auth token. */
function getStoredToken() {
  return localStorage.getItem('authToken');
}

/** Decode JWT payload (base64url). */
function decodeJwtPayload(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length < 2) return null;
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + (4 - (base64.length % 4 || 4)), '=');
    const json = atob(padded);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/** Get the tenant ID for the current user. Prefer the JWT payload to avoid mismatches. */
export function getTenantId() {
  const tokenPayload = decodeJwtPayload(getStoredToken());
  if (tokenPayload?.tenantId) return String(tokenPayload.tenantId);
  return getStoredUser()?.tenantId || null;
}

// ─── Branding cache helpers ────────────────────────────────────────────────
const BRANDING_CACHE_PREFIX = 'brandingCache:';

function readBrandingCache(tenantId) {
  if (!tenantId) return null;
  try {
    const raw = localStorage.getItem(`${BRANDING_CACHE_PREFIX}${tenantId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeBrandingCache(tenantId, branding) {
  if (!tenantId || !branding) return;
  try {
    localStorage.setItem(`${BRANDING_CACHE_PREFIX}${tenantId}`, JSON.stringify(branding));
  } catch {
    // ignore storage errors
  }
}

// ─── Authentication ──────────────────────────────────────────────────────────

/**
 * Login with email + password.
 * Returns { ok, user, tenant, token } or { ok: false, error }.
 */
export async function loginUser(email, password) {
  if (!email || !password) return { ok: false, error: 'Email and password are required' };
  try {
    const { data } = await http.post('/auth/login', { email, password });
    return { ok: true, user: data.user, tenant: data.tenant, token: data.token };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Login failed' };
  }
}

/**
 * Register a new tenant + owner account.
 * Returns { ok, user, tenant, token } or { ok: false, error }.
 */
export async function registerTenant({ name, slug, ownerName, ownerEmail, ownerPassword }) {
  try {
    const { data } = await http.post('/auth/register', {
      tenantName:  name,
      tenantSlug:  slug || name.toLowerCase().replace(/\s+/g, '-'),
      ownerName,
      ownerEmail,
      password:    ownerPassword || 'demo123',
    });
    return { ok: true, user: data.user, tenant: data.tenant, token: data.token };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Registration failed' };
  }
}

/** Clear local session — no backend call required for JWT. */
export function logoutUser() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
  return { ok: true };
}

/**
 * Verify the stored token and fetch the current user + tenant.
 * Returns { user } where user has a .tenant property, or { user: null }.
 */
export async function fetchCurrentUser() {
  try {
    const { data } = await http.get('/auth/me');
    // Attach tenant data onto user so existing pages can read user.tenant
    const user = {
      ...data.user,
      id:       String(data.user.id || data.user._id),
      tenantId: String(data.user.tenantId),
      tenant:   {
        ...data.tenant,
        id:   String(data.tenant.id || data.tenant._id),
        // Provide sensible defaults for fields used by Dashboard.jsx
        planLimits: { websites: 10, pages: 50, storage: 1024, ai: 100, domains: 5 },
        usage:      { aiGenerations: 0, storage: 0, bandwidth: 0 },
        members:    [],
      },
    };
    return { user };
  } catch {
    return { user: null };
  }
}

// ─── Projects (mapped to "websites" in the UI) ────────────────────────────────

/** List all projects belonging to the current user. */
export async function fetchWebsites() {
  const tenantId = getTenantId();
  if (!tenantId) return { websites: [], error: 'Unauthorized' };
  try {
    const { data } = await http.get(`/projects/${tenantId}`);
    return { websites: (data.projects || []).map(normalizeProject) };
  } catch (err) {
    return { websites: [], error: err.response?.data?.error || 'Failed to load projects' };
  }
}

/** Fetch a single project by ID. */
export async function fetchWebsite(projectId) {
  const tenantId = getTenantId();
  if (!tenantId) return { website: null };
  try {
    const { data } = await http.get(`/projects/${tenantId}/${projectId}`);
    return { website: normalizeProject(data.project) };
  } catch {
    return { website: null };
  }
}

/** Create a new project (returns normalised "website" object). */
export async function createWebsite({ name, description = '' }) {
  const tenantId = getTenantId();
  if (!tenantId) return { ok: false, error: 'Not authenticated' };
  try {
    const { data } = await http.post(`/projects/${tenantId}`, { name, description });
    return { ok: true, website: normalizeProject(data.project) };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Failed to create project' };
  }
}

/** Update project metadata (name, description, status). */
export async function modifyWebsite(id, updates) {
  const tenantId = getTenantId();
  if (!tenantId) return { ok: false, error: 'Not authenticated' };
  try {
    const { data } = await http.put(`/projects/${tenantId}/${id}`, updates);
    return { ok: true, website: normalizeProject(data.project) };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Update failed' };
  }
}

/** Publish a project (set status = published). */
export async function deployWebsite(id) {
  return modifyWebsite(id, { status: 'published' });
}

/** Permanently delete a project and all its versions. */
export async function removeWebsiteById(id) {
  const tenantId = getTenantId();
  if (!tenantId) return { ok: false, error: 'Not authenticated' };
  try {
    await http.delete(`/projects/${tenantId}/${id}`);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Delete failed' };
  }
}

/**
 * Normalise a backend Project document into the shape the existing UI expects
 * (which uses "website" terminology).
 */
function normalizeProject(proj) {
  if (!proj) return null;
  const id = String(proj._id || proj.id);
  const slug = proj.name?.toLowerCase().replace(/\s+/g, '-') || id;
  return {
    id,
    _id: id,
    name: proj.name || 'Untitled',
    description: proj.description || '',
    status: proj.status || 'draft',
    slug,
    domain: {
      subdomain: `${slug}.sitepilot.app`,
      custom:    null,
      verified:  false,
      ssl:       false,
    },
    settings: {
      favicon: '',
      seo: { title: proj.name, description: proj.description || '' },
    },
    // Show 1 "page" when a version exists
    pageCount: proj.activeVersionId ? 1 : 0,
    createdAt:       proj.createdAt,
    updatedAt:       proj.updatedAt,
    publishedAt:     proj.publishedAt || null,
    activeVersionId: proj.activeVersionId,
    // Populated version document (if present)
    activeVersion:
      proj.activeVersionId && typeof proj.activeVersionId === 'object'
        ? proj.activeVersionId
        : null,
  };
}

// ─── Pages (stub — backend stores HTML in VersionHistory, not as separate pages) ─

export function fetchPages()     { return { pages: [] }; }
export function createPage()     { return { ok: true }; }
export function modifyPage()     { return { ok: true }; }
export function removePageById() { return { ok: true }; }

// ─── AI Website Generation ────────────────────────────────────────────────────

/**
 * Generate a website via Gemini on the backend and save as a new version.
 * @param {string} prompt - User's generation/modification prompt
 * @param {array} history - Edit history (unused in backend currently)
 * @param {string} projectId - Project ID
 * @param {string} previousHtml - Previous version's HTML for styling consistency
 * Returns { ok, html, versionNumber, usage } or { ok: false, error }.
 */
export async function generateAIWebsite(prompt, history = [], projectId, previousHtml = '') {
  const tenantId = getTenantId();
  if (!tenantId) return { ok: false, error: 'Not authenticated' };
  if (!projectId) return { ok: false, error: 'Project ID is required for generation' };

  try {
    const { data } = await http.post(
      `/projects/${tenantId}/${projectId}/generate`,
      { prompt, previousHtml },
    );

    const version = data.version;
    return {
      ok:            true,
      html:          version.htmlCode || '',
      versionNumber: version.versionNumber,
      version:       version,
      businessType:  'ai-generated',
      businessName:  '',
      usage:         { used: version.versionNumber, limit: 100 },
    };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'AI generation failed' };
  }
}

// ─── Tenant / Superadmin helpers ─────────────────────────────────────────────

/** Fetch a list of all tenants (public endpoint). */
export async function fetchAllTenants() {
  try {
    const { data } = await http.get('/tenants/all');
    return { tenants: data.tenants || [], count: data.count || 0 };
  } catch (err) {
    return { tenants: [], error: err.response?.data?.error || 'Failed to fetch tenants' };
  }
}

/** Fetch information about a specific tenant. */
export async function fetchTenantInfo(tenantId) {
  if (!tenantId) return { tenant: null, error: 'Tenant ID required' };
  try {
    const { data } = await http.get(`/tenants/${tenantId}`);
    return { tenant: data.tenant };
  } catch (err) {
    return { tenant: null, error: err.response?.data?.error || 'Failed to fetch tenant' };
  }
}

/** Get all users belonging to a tenant. */
export async function fetchTenantUsers(tenantId) {
  if (!tenantId) return { users: [], error: 'Tenant ID required' };
  try {
    const { data } = await http.get(`/tenants/${tenantId}/users`);
    return { users: data.users || [], count: data.count || 0 };
  } catch (err) {
    return { users: [], error: err.response?.data?.error || 'Failed to fetch users' };
  }
}

/** Get all projects for a specific tenant (superadmin). */
export async function fetchTenantProjects(tenantId) {
  if (!tenantId) return { projects: [], error: 'Tenant ID required' };
  try {
    const { data } = await http.get(`/projects/${tenantId}/all`);
    return { projects: data.projects || [] };
  } catch (err) {
    return { projects: [], error: err.response?.data?.error || 'Failed to fetch projects' };
  }
}

// ─── Version History ──────────────────────────────────────────────────────────

export async function fetchVersions(projectId) {
  const tenantId = getTenantId();
  if (!tenantId || !projectId) return { versions: [] };
  try {
    const { data } = await http.get(`/projects/${tenantId}/${projectId}/versions`);
    return { versions: data.versions || [] };
  } catch (err) {
    return { versions: [], error: err.response?.data?.error || 'Failed to load version history' };
  }
}

export async function rollbackVersion(projectId, versionId) {
  const tenantId = getTenantId();
  if (!tenantId) return { ok: false, error: 'Not authenticated' };
  try {
    const { data } = await http.put(
      `/projects/${tenantId}/${projectId}/versions/${versionId}/rollback`,
    );
    return { ok: true, version: data.version };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Rollback failed' };
  }
}

// ─── Branding ─────────────────────────────────────────────────────────────────

/** Fetch branding for the current tenant. */
export async function fetchBranding() {
  const tenantId = getTenantId();
  if (!tenantId) return { branding: null };
  const cached = readBrandingCache(tenantId);
  try {
    const { data } = await http.get(`/branding/${tenantId}`);
    writeBrandingCache(tenantId, data.branding);
    return { branding: data.branding };
  } catch {
    return { branding: cached };
  }
}

/**
 * Update branding fields.
 * Maps frontend field names to backend expected field names
 */
export async function modifyTenant(updates) {
  const tenantId = getTenantId();
  if (!tenantId) return { ok: false, error: 'Not authenticated' };

  // Map frontend field names to backend expected field names
  const fieldMapping = {
    'brandName': 'companyName',
    'brandDescription': 'companyDescription',
    // Keep direct mappings for fields that match
    'companyName': 'companyName',
    'companyDescription': 'companyDescription',
    'primaryColor': 'primaryColor',
    'secondaryColor': 'secondaryColor',
    'accentColor': 'accentColor',
    'backgroundColor': 'backgroundColor',
    'bgColor': 'bgColor',
    'textColor': 'textColor',
    'fontHeading': 'fontHeading',
    'fontBody': 'fontBody',
    'logo': 'logo',
    'services': 'services'
  };

  const payload = {};
  
  // Handle both flat objects and objects with branding sub-key
  const source = updates.branding || updates;
  
  for (const [frontendKey, backendKey] of Object.entries(fieldMapping)) {
    if (source[frontendKey] !== undefined) {
      payload[backendKey] = source[frontendKey];
    }
  }

  try {
    const { data } = await http.put(`/branding/${tenantId}`, payload);
    writeBrandingCache(tenantId, data.branding);
    return { ok: true, branding: data.branding };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Update failed' };
  }
}

// ─── Gallery Images ─────────────────────────────────────────────────────────

/**
 * Delete an image from the gallery
 * @param {string} imageId - The ID of the image to delete
 */
export async function deleteGalleryImage(imageId) {
  const tenantId = getTenantId();
  if (!tenantId) return { ok: false, error: 'Not authenticated' };
  
  try {
    const { data } = await http.delete(`/branding/${tenantId}/images/${imageId}`);
    writeBrandingCache(tenantId, data.branding);
    return { ok: true, branding: data.branding };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Failed to delete image' };
  }
}

// Note: Gallery image upload is handled directly via Cloudinary from the frontend
// After upload, call modifyTenant with the new image URL to add to the gallery

// ─── Services CRUD ─────────────────────────────────────────────────────────

/**
 * Add a new service
 * @param {Object} serviceData - { name, description?, price?, icon? }
 */
export async function addService(serviceData) {
  const tenantId = getTenantId();
  if (!tenantId) return { ok: false, error: 'Not authenticated' };
  
  try {
    const { data } = await http.post(`/branding/${tenantId}/services`, serviceData);
    // Update cache with new service
    const cached = readBrandingCache(tenantId);
    if (cached) {
      cached.services = [...(cached.services || []), data.service];
      writeBrandingCache(tenantId, cached);
    }
    return { ok: true, service: data.service };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Failed to add service' };
  }
}

/**
 * Update an existing service
 * @param {string} serviceId - ID of the service to update
 * @param {Object} updates - { name?, description?, price?, icon? }
 */
export async function updateService(serviceId, updates) {
  const tenantId = getTenantId();
  if (!tenantId) return { ok: false, error: 'Not authenticated' };
  
  try {
    const { data } = await http.put(`/branding/${tenantId}/services/${serviceId}`, updates);
    // Update cache
    const cached = readBrandingCache(tenantId);
    if (cached && cached.services) {
      const index = cached.services.findIndex(s => s._id === serviceId);
      if (index !== -1) {
        cached.services[index] = data.service;
        writeBrandingCache(tenantId, cached);
      }
    }
    return { ok: true, service: data.service };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Failed to update service' };
  }
}

/**
 * Delete a service
 * @param {string} serviceId - ID of the service to delete
 */
export async function deleteService(serviceId) {
  const tenantId = getTenantId();
  if (!tenantId) return { ok: false, error: 'Not authenticated' };
  
  try {
    const { data } = await http.delete(`/branding/${tenantId}/services/${serviceId}`);
    writeBrandingCache(tenantId, data.branding);
    return { ok: true, branding: data.branding };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Failed to delete service' };
  }
}

// ─── Team Management ──────────────────────────────────────────────────────────

export async function fetchTeam() {
  const tenantId = getTenantId();
  if (!tenantId) return { users: [] };
  try {
    const { data } = await http.get(`/tenants/${tenantId}/users`);
    return { users: data.users || [] };
  } catch {
    return { users: [] };
  }
}

export async function inviteUser({ name, email, password, role = 'editor' }) {
  const tenantId = getTenantId();
  if (!tenantId) return { ok: false, error: 'Not authenticated' };
  try {
    const { data } = await http.post(`/tenants/${tenantId}/users`, { name, email, password, role });
    return { ok: true, user: data.user };
  } catch (err) {
    return { ok: false, error: err.response?.data?.error || 'Failed to invite user' };
  }
}

// ─── Billing (stubs — no payment backend yet) ─────────────────────────────────

export function fetchBilling()        { return { subscription: null }; }
export function changePlan()          { return { ok: true }; }

// ─── Legacy AI helper stubs (keep imports working) ────────────────────────────

export function generateAILayout()      { return { ok: true, result: null }; }
export function generateAIComponent()   { return { ok: true, result: null }; }
export function suggestAISEO()          { return { ok: true, result: null }; }
export function checkAIAccessibility()  { return { ok: true, result: null }; }