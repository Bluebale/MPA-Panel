import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const UserAnalyticsPage = () => {
    const { userAnalytics } = MOCK_DATA;
    return (
        <div>
            <h3 style={{ marginTop: 0 }}>User Analytics</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                 <div className="card"><h4>Avg. Session</h4><p style={{fontSize: '1.5rem', fontWeight: 'bold'}}>{userAnalytics.avgSessionDuration}</p></div>
                 <div className="card"><h4>Daily Active Users</h4><p style={{fontSize: '1.5rem', fontWeight: 'bold'}}>{userAnalytics.dailyActiveUsers}</p></div>
                 <div className="card"><h4>Monthly Active Users</h4><p style={{fontSize: '1.5rem', fontWeight: 'bold'}}>{userAnalytics.monthlyActiveUsers}</p></div>
            </div>
            <h4>Feature Adoption</h4>
            <ul>
                {Object.entries(userAnalytics.featureAdoption).map(([feature, rate]) => (
                    <li key={feature}>{feature}: <strong>{rate}</strong></li>
                ))}
            </ul>
        </div>
    );
};
