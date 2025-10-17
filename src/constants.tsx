import React from 'react';

export const ICON_DATA = {
    DASHBOARD: { path: <><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></> },
    MEAL_PLANS: { path: <><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M15.31 8.69 8.69 15.31"></path><path d="m14 10-1.5 4-1.5-4"></path></> },
    ANALYTICS: { path: <><path d="M12 20V10"></path><path d="M18 20V4"></path><path d="M6 20V16"></path></> },
    COUPONS: { path: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></> },
    THEMES: { path: <><path d="M12 2.69l.34.34a10 10 0 0 1 9.35 11.96l.31.01A2 2 0 0 1 20 17H4a2 2 0 0 1-2-2 10 10 0 0 1 9.66-12.31L12 2.69z"></path><path d="M12 17a3 3 0 0 0 3-3H9a3 3 0 0 0 3 3z"></path></> },
    ADMIN_ROLES: { path: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></> },
    SETTINGS: { path: <><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></> },
    USERS: { path: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></> },
    SUBSCRIPTIONS: { path: <><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></> },
    LOGOUT: { path: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></> },
    MENU: { path: <><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></> },
    NOTIFICATION: { path: <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></> },
    SEARCH: { path: <><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></> },
    CHEVRON_RIGHT: { path: <polyline points="9 18 15 12 9 6"></polyline>, size: 16 },
    UPLOAD: { path: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></> },
    TRASH: { path: <><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></> },
};

export const ROLES = {
  SUPER_ADMIN: 'Super Admin',
  SUB_ADMIN: 'Sub Admin',
  MARKETING_ADMIN: 'Marketing Admin',
};

export const PERMISSIONS = {
  DASHBOARD: [ROLES.SUPER_ADMIN, ROLES.SUB_ADMIN, ROLES.MARKETING_ADMIN],
  MEAL_PLANS: [ROLES.SUPER_ADMIN, ROLES.SUB_ADMIN],
  ANALYTICS: [ROLES.SUPER_ADMIN, ROLES.SUB_ADMIN, ROLES.MARKETING_ADMIN],
  COUPONS_AFFILIATES: [ROLES.SUPER_ADMIN, ROLES.MARKETING_ADMIN],
  THEMES: [ROLES.SUPER_ADMIN, ROLES.SUB_ADMIN],
  ADMIN_ROLES: [ROLES.SUPER_ADMIN],
  SETTINGS: [ROLES.SUPER_ADMIN, ROLES.SUB_ADMIN],
  USERS: [ROLES.SUPER_ADMIN, ROLES.SUB_ADMIN],
  SUBSCRIPTIONS: [ROLES.SUPER_ADMIN, ROLES.SUB_ADMIN],
};

export const PAGES = {
    DASHBOARD: { name: 'Dashboard', icon: 'DASHBOARD', subPages: { CHARTS: 'Charts & Graphs', HEALTH: 'App/Site Health Report', RETENTION: 'User Retention Chart' } },
    MEAL_PLANS: { name: 'Meal Plans', icon: 'MEAL_PLANS', subPages: { LIBRARY: 'Recipes Library', UPLOAD: 'Bulk Upload', AI_ASSISTANT: 'AI Assistant' } },
    ANALYTICS: { name: 'Analytics', icon: 'ANALYTICS', subPages: { USER_ANALYTICS: 'User Analytics', DEMOGRAPHICS: 'Demographics' } },
    COUPONS_AFFILIATES: { name: 'Coupons & Affiliates', icon: 'COUPONS', subPages: { COUPONS: 'Coupon Management', AFFILIATES: 'Affiliate Tracking', INFLUENCERS: 'Influencer Management' } },
    THEMES: { name: 'Themes', icon: 'THEMES', subPages: { CREATE: 'Create/Upload Theme', CONTROL: 'Theme Control' } },
    ADMIN_ROLES: { name: 'Admin Roles', icon: 'ADMIN_ROLES', subPages: { LIST: 'Admin List', CREATE: 'Create New Admin', PERMISSIONS: 'Role Permissions' } },
    SETTINGS: { name: 'Settings', icon: 'SETTINGS', subPages: { GENERAL: 'General Settings', NOTIFICATIONS: 'Email/Notifications', API: 'API & Integrations', SECURITY: 'Security Settings', LOGS: 'System Logs' } },
    USERS: { name: 'Users', icon: 'USERS', subPages: { LIST: 'User List', PROFILE: 'Profile View', CONTROL: 'Account Control' } },
    SUBSCRIPTIONS: { name: 'Subscriptions', icon: 'SUBSCRIPTIONS', subPages: { PLANS: 'Subscription Plans', USER_SUBSCRIPTIONS: 'User Subscriptions', PAYMENTS: 'Payments' } },
};