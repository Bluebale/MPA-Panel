import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const HealthPage = () => {
    const { healthData } = MOCK_DATA;
    return (
        <div>
            <h3 style={{ marginTop: 0 }}>App/Site Health Report</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {Object.entries(healthData).map(([key, value]) => (
                    <div className="card" key={key}>
                        <h4 style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1')}</h4>
                        <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>{value}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
