import React from 'react';
import { MOCK_DATA } from '../../data/mockData';
import { LineChart } from '../../components/charts/LineChart';

interface StatCardProps {
    title: string;
    value: string | number;
}

// FIX: Explicitly typing StatCard as React.FC resolves a TypeScript error. It ensures the 'key' prop, required by React for lists, is not incorrectly treated as a component prop.
const StatCard: React.FC<StatCardProps> = ({ title, value }) => (
    <div className="card" style={{ padding: '1.5rem' }}>
        <h3 style={{ marginTop: 0, color: 'var(--text-secondary)', textTransform: 'capitalize', fontSize: '1rem', fontWeight: 500 }}>
            {title.replace(/([A-Z])/g, ' $1')}
        </h3>
        <p style={{ fontSize: '2.25rem', margin: 0, fontWeight: 'bold', color: 'var(--text-primary)' }}>
            {typeof value === 'number' ? value.toLocaleString() : value}
        </p>
    </div>
);


export const ChartsPage = () => {
    return (
        <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {Object.entries(MOCK_DATA.dashboard).map(([key, value]) => (
                    <StatCard key={key} title={key} value={value} />
                ))}
            </div>
            <div className="card">
                <LineChart data={MOCK_DATA.lineChartData} title="New User Signups" />
            </div>
        </div>
    );
};