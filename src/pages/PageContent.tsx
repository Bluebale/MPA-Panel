import React from 'react';
import { getPageInfo } from '../utils/helpers';
import { PlaceholderPage } from './PlaceholderPage';

// Dashboard
import { ChartsPage } from './dashboard/ChartsPage';
import { HealthPage } from './dashboard/HealthPage';
import { RetentionPage } from './dashboard/RetentionPage';
// Meal Plans
import { LibraryPage } from './mealplans/LibraryPage';
import { UploadPage } from './mealplans/UploadPage';
import { AiAssistantPage } from './mealplans/AiAssistantPage';
// Analytics
import { UserAnalyticsPage } from './analytics/UserAnalyticsPage';
import { DemographicsPage } from './analytics/DemographicsPage';
// Coupons
import { CouponsPage } from './coupons/CouponsPage';
import { AffiliatesPage } from './coupons/AffiliatesPage';
import { InfluencersPage } from './coupons/InfluencersPage';
// Themes
import { CreateThemePage } from './themes/CreateThemePage';
import { ThemeControlPage } from './themes/ThemeControlPage';
// Admin Roles
import { AdminListPage } from './adminroles/AdminListPage';
import { CreateAdminPage } from './adminroles/CreateAdminPage';
import { PermissionsPage } from './adminroles/PermissionsPage';
// Settings
import { GeneralPage } from './settings/GeneralPage';
import { NotificationsPage } from './settings/NotificationsPage';
import { ApiPage } from './settings/ApiPage';
import { SecurityPage } from './settings/SecurityPage';
import { LogsPage } from './settings/LogsPage';
// Users
import { UserListPage } from './users/UserListPage';
import { ProfileViewPage } from './users/ProfileViewPage';
import { AccountControlPage } from './users/AccountControlPage';
// Subscriptions
import { PlansPage } from './subscriptions/PlansPage';
import { UserSubscriptionsPage } from './subscriptions/UserSubscriptionsPage';
import { PaymentsPage } from './subscriptions/PaymentsPage';


export const PageContent = ({ pageKey }: { pageKey: string }) => {
    const { title } = getPageInfo(pageKey);

    const renderContent = () => {
        switch (pageKey) {
            // Dashboard
            case 'DASHBOARD/CHARTS': return <ChartsPage />;
            case 'DASHBOARD/HEALTH': return <HealthPage />;
            case 'DASHBOARD/RETENTION': return <RetentionPage />;
            // Meal Plans
            case 'MEAL_PLANS/LIBRARY': return <LibraryPage />;
            case 'MEAL_PLANS/UPLOAD': return <UploadPage />;
            case 'MEAL_PLANS/AI_ASSISTANT': return <AiAssistantPage />;
            // Analytics
            case 'ANALYTICS/USER_ANALYTICS': return <UserAnalyticsPage />;
            case 'ANALYTICS/DEMOGRAPHICS': return <DemographicsPage />;
            // Coupons
            case 'COUPONS_AFFILIATES/COUPONS': return <CouponsPage />;
            case 'COUPONS_AFFILIATES/AFFILIATES': return <AffiliatesPage />;
            case 'COUPONS_AFFILIATES/INFLUENCERS': return <InfluencersPage />;
            // Themes
            case 'THEMES/CREATE': return <CreateThemePage />;
            case 'THEMES/CONTROL': return <ThemeControlPage />;
            // Admin Roles
            case 'ADMIN_ROLES/LIST': return <AdminListPage />;
            case 'ADMIN_ROLES/CREATE': return <CreateAdminPage />;
            case 'ADMIN_ROLES/PERMISSIONS': return <PermissionsPage />;
            // Settings
            case 'SETTINGS/GENERAL': return <GeneralPage />;
            case 'SETTINGS/NOTIFICATIONS': return <NotificationsPage />;
            case 'SETTINGS/API': return <ApiPage />;
            case 'SETTINGS/SECURITY': return <SecurityPage />;
            case 'SETTINGS/LOGS': return <LogsPage />;
            // Users
            case 'USERS/LIST': return <UserListPage />;
            case 'USERS/PROFILE': return <ProfileViewPage />;
            case 'USERS/CONTROL': return <AccountControlPage />;
            // Subscriptions
            case 'SUBSCRIPTIONS/PLANS': return <PlansPage />;
            case 'SUBSCRIPTIONS/USER_SUBSCRIPTIONS': return <UserSubscriptionsPage />;
            case 'SUBSCRIPTIONS/PAYMENTS': return <PaymentsPage />;

            default:
                return <PlaceholderPage title={title} />;
        }
    };

    return <div className="page-content-animation">{renderContent()}</div>;
};