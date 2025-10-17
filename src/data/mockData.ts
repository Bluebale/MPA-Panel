export const MOCK_DATA = {
    dashboard: {
        downloads: 125430,
        guestUsers: 89320,
        loggedInUsers: 36110,
        subscribedUsers: 9876,
    },
    lineChartData: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
            {
                label: 'New Users',
                data: [65, 59, 80, 81, 56, 55, 40],
                borderColor: 'rgb(103, 61, 230)',
                backgroundColor: 'rgba(103, 61, 230, 0.1)',
            },
        ],
    },
    retentionData: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
        datasets: [
            {
                label: 'User Retention %',
                data: [100, 78, 62, 45, 30],
                backgroundColor: 'rgba(103, 61, 230, 0.8)',
            },
        ],
    },
    healthData: {
        uptime: '99.98%',
        responseTime: '120ms',
        apiStatus: 'Operational',
        databaseStatus: 'Operational',
        errorRate: '0.02%',
    },
    users: [
        { id: 1, name: 'Alice Johnson', email: 'alice.j@example.com', plan: 'Premium', status: 'Active', joined: '2023-01-15' },
        { id: 2, name: 'Bob Williams', email: 'bob.w@example.com', plan: 'Free', status: 'Active', joined: '2023-02-20' },
        { id: 3, name: 'Charlie Brown', email: 'charlie.b@example.com', plan: 'Premium', status: 'Suspended', joined: '2023-03-05' },
        { id: 4, name: 'Diana Miller', email: 'diana.m@example.com', plan: 'Free', status: 'Active', joined: '2023-04-10' },
        { id: 5, name: 'Ethan Garcia', email: 'ethan.g@example.com', plan: 'Premium', status: 'Active', joined: '2023-05-21' },
    ],
    recipes: [
        { id: 101, name: 'Classic Lasagna', category: 'Italian', difficulty: 'Medium', createdBy: 'Admin' },
        { id: 102, name: 'Vegan Buddha Bowl', category: 'Vegan', difficulty: 'Easy', createdBy: 'Admin' },
        { id: 103, name: 'Keto Chicken Stir-fry', category: 'Keto', difficulty: 'Easy', createdBy: 'User' },
    ],
    userAnalytics: {
        avgSessionDuration: '12m 45s',
        dailyActiveUsers: '4,521',
        monthlyActiveUsers: '28,930',
        featureAdoption: {
            'Recipe Search': '85%',
            'Meal Planner': '65%',
            'AI Assistant': '30%',
        }
    },
    demographics: [
        { country: 'USA', users: 45000 },
        { country: 'Canada', users: 12000 },
        { country: 'UK', users: 9500 },
        { country: 'Australia', users: 8000 },
    ],
    coupons: [
        { id: 'SUMMER25', discount: '25%', status: 'Active', redemptions: 1203 },
        { id: 'NEWUSER10', discount: '10%', status: 'Active', redemptions: 5890 },
        { id: 'EXPIRED01', discount: '15%', status: 'Expired', redemptions: 432 },
    ],
    affiliates: [
        { id: 1, name: 'Healthy Living Blog', commission: '20%', clicks: 5400, signups: 450 },
        { id: 2, name: 'Keto Recipes Inc.', commission: '25%', clicks: 8900, signups: 912 },
    ],
    influencers: [
        { id: 1, name: 'Fit foodie', platform: 'Instagram', followers: '1.2M', campaign: 'Summer Shred' },
        { id: 2, name: 'Vegan Vibes', platform: 'YouTube', followers: '850K', campaign: 'Veganuary' },
    ],
    themes: [
        { id: 'default_light', name: 'Default Light', active: true },
        { id: 'midnight_dark', name: 'Midnight Dark', active: false },
    ],
    admins: [
        { id: 1, name: 'John Doe', email: 'john.d@admin.com', role: 'Super Admin', lastLogin: '2024-07-28 10:00 AM' },
        { id: 2, name: 'Jane Smith', email: 'jane.s@admin.com', role: 'Marketing Admin', lastLogin: '2024-07-28 09:30 AM' },
    ],
    rolePermissions: {
        'Super Admin': ['Create/Read/Update/Delete on all'],
        'Sub Admin': ['Read on all', 'Create/Update on Meal Plans, Users'],
        'Marketing Admin': ['Read on Dashboard, Analytics', 'Create/Update on Coupons'],
    },
    settings: {
        general: { siteName: 'Meal Planner Pro', maintenanceMode: false },
        notifications: { newSignUp: true, subscriptionCancelled: true },
        api: { apiKey: '**********', rateLimit: 1000 },
        security: { twoFactorAuth: true, passwordMinLength: 8 },
    },
    systemLogs: [
        { timestamp: '2024-07-28 10:05:12', level: 'INFO', message: 'User Alice Johnson updated profile' },
        { timestamp: '2024-07-28 10:02:45', level: 'ERROR', message: 'Failed to process payment for user Bob Williams' },
        { timestamp: '2024-07-28 09:55:30', level: 'INFO', 'message': 'Admin John Doe logged in' },
    ],
    subscriptionPlans: [
        { id: 'free_tier', name: 'Free', price: '$0/month', features: ['Access to 10 recipes', 'Basic meal planner'] },
        { id: 'premium_monthly', name: 'Premium Monthly', price: '$9.99/month', features: ['Unlimited recipes', 'AI Assistant', 'Advanced analytics'] },
        { id: 'premium_yearly', name: 'Premium Yearly', price: '$99.99/year', features: ['All Premium features', '1 month free'] },
    ],
    payments: [
        { id: 'pay_1', userId: 1, amount: '$9.99', date: '2024-07-15', status: 'Success' },
        { id: 'pay_2', userId: 3, amount: '$9.99', date: '2024-07-05', status: 'Success' },
        { id: 'pay_3', userId: 5, amount: '$99.99', date: '2024-05-21', status: 'Success' },
    ],
};
