import apiClient from './apiClient';

// ── All routes now require tenantId as the first param ─────────────────────
// Branding is now TENANT-LEVEL (not per-project)
// Only ADMIN users can modify branding
// Usage: getBranding(tenantId) → GET /api/branding/:tenantId

// ── Get / Update branding (admin-only for updates) ────────────────────────────
export const getBranding    = (tenantId)        => apiClient.get(`/branding/${tenantId}`);
export const updateBranding = (tenantId, data)  => apiClient.put(`/branding/${tenantId}`, data);

// ── Logo upload (admin-only) ─────────────────────────────────────────────────
// NOTE: this endpoint no longer exists; logos must be uploaded directly to
// Cloudinary from the frontend.  The UI uses `services/cloudinary.js` and
// then calls `updateBranding` with the resulting URL.
export const uploadLogo = () => {
  throw new Error('uploadLogo is deprecated and no longer available');
};

// ── Gallery image upload / delete (admin-only) ───────────────────────────────
// These routes were removed in favour of frontend uploads; clients should
// manage gallery images via Cloudinary directly and then update branding
// with the resulting URLs.  The helpers remain as throwers for clarity.
export const uploadImage = () => { throw new Error('uploadImage is deprecated'); };

export const deleteImage = () => { throw new Error('deleteImage is deprecated'); };

// ── Services CRUD (admin-only) ───────────────────────────────────────────────
export const addService    = (tenantId, data)            => apiClient.post(`/branding/${tenantId}/services`, data);
export const updateService = (tenantId, serviceId, data) => apiClient.put(`/branding/${tenantId}/services/${serviceId}`, data);
export const deleteService = (tenantId, serviceId)       => apiClient.delete(`/branding/${tenantId}/services/${serviceId}`);
