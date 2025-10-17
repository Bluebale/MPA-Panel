import React from 'react';
import { MOCK_DATA } from '../../data/mockData';
import { BarChart } from '../../components/charts/BarChart';

export const RetentionPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>User Retention Chart</h3>
            <BarChart data={MOCK_DATA.retentionData} title="Weekly User Retention Cohort" />
        </div>
    );
};