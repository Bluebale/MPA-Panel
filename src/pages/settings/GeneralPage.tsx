import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const GeneralPage = () => {
    const { settings } = MOCK_DATA;
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>General Settings</h3>
            <div className="form-group">
                <label htmlFor="site-name">Site Name</label>
                <input id="site-name" type="text" className="input" defaultValue={settings.general.siteName} />
            </div>
            <div className="form-group">
                <label>
                    <input type="checkbox" defaultChecked={settings.general.maintenanceMode} />
                    Enable Maintenance Mode
                </label>
            </div>
            <button className="button">Save Settings</button>
        </div>
    );
};