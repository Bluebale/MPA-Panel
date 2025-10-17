import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const SecurityPage = () => {
    const { settings } = MOCK_DATA;
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Security Settings</h3>
            <div className="form-group">
                <label>
                    <input type="checkbox" defaultChecked={settings.security.twoFactorAuth} />
                    Require Two-Factor Authentication for Admins
                </label>
            </div>
             <div className="form-group">
                <label>Minimum Password Length</label>
                <input type="number" className="input" defaultValue={settings.security.passwordMinLength} />
            </div>
            <button className="button">Save Settings</button>
        </div>
    );
};