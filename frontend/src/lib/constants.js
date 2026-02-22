// Shared role and permission constants

export const ROLE_LEVEL = { admin: 3, editor: 2, viewer: 1 };
export const ROLE_COLOR = { admin: '#8b5cf6', editor: '#10b981', viewer: '#6b7280' };

export const ROLE_META = {
    admin: {
        id: 'admin',
        label: 'Admin',
        color: '#8b5cf6',
        desc: 'Full access: manage team, branding, deployments, billing'
    },
    editor: {
        id: 'editor',
        label: 'Editor',
        color: '#10b981',
        desc: 'Create & edit websites, use AI builder, manage branding'
    },
    viewer: {
        id: 'viewer',
        label: 'Viewer',
        color: '#6b7280',
        desc: 'Read-only access to websites and analytics'
    },
};

export const PERMISSIONS = {
    admin: [
        'Manage Team',
        'Manage Branding',
        'AI Builder',
        'Create Websites',
        'Delete Websites',
        'View Analytics',
        'Domains',
        'Deployments',
        'Billing',
        'Versions'
    ],
    editor: [
        'Manage Branding',
        'AI Builder',
        'Create Websites',
        'View Analytics',
        'Versions'
    ],
    viewer: [
        'View Analytics',
        'Versions (read-only)'
    ],
};

// Cloudinary configuration (frontend only). These should be defined in
// your environment (e.g. .env file) when building the application.
// VITE_APP_CLOUDINARY_CLOUD_NAME and VITE_APP_CLOUDINARY_UPLOAD_PRESET
// are picked up by the helper in services/cloudinary.js.
export const CLOUDINARY_CLOUD_NAME =
  import.meta.env.VITE_APP_CLOUDINARY_CLOUD_NAME || '';

export const CLOUDINARY_UPLOAD_PRESET =
  import.meta.env.VITE_APP_CLOUDINARY_UPLOAD_PRESET || '';

