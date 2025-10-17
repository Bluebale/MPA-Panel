import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const NotificationsPage = () => {
    const { settings } = MOCK_DATA;
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Email/Notifications</h3>
             <div className="form-group">
                <label>
                    <input type="checkbox" defaultChecked={settings.notifications.newSignUp} />
                    Send email on new user sign-up
                </label>
            </div>
            <div className="form-group">
                <label>
                    <input type="checkbox" defaultChecked={settings.notifications.subscriptionCancelled} />
                    Send email when a subscription is cancelled
                </label>
            </div>
            <button className="button">Save Settings</button>
        </div>
    );
};