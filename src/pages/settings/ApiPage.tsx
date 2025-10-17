import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const ApiPage = () => {
    const { settings } = MOCK_DATA;
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>API & Integrations</h3>
            <div className="form-group">
                <label>API Key</label>
                <input type="text" className="input" readOnly value={settings.api.apiKey} />
            </div>
            <div className="form-group">
                <label>Rate Limit (requests per minute)</label>
                <input type="number" className="input" defaultValue={settings.api.rateLimit} />
            </div>
            <button className="button">Save Settings</button>
        </div>
    );
};