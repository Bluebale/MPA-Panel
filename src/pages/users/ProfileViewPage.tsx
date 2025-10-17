import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const ProfileViewPage = () => {
    const user = MOCK_DATA.users[0];
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>User Profile: {user.name}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Plan:</strong> {user.plan}</p>
            <p><strong>Status:</strong> {user.status}</p>
            <p><strong>Joined:</strong> {user.joined}</p>
        </div>
    );
};