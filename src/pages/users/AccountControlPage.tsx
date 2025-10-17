import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const AccountControlPage = () => {
    const user = MOCK_DATA.users[0];
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Account Control: {user.name}</h3>
            <p>Manage user account settings and actions.</p>
            <div style={{display: 'flex', gap: '1rem'}}>
                <button className="button">Reset Password</button>
                <button className="button" style={{backgroundColor: '#dc3545'}}>Suspend Account</button>
            </div>
        </div>
    );
};