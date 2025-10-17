import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const UserSubscriptionsPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>User Subscriptions</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>User Name</th>
                            <th>Email</th>
                            <th>Plan</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_DATA.users.map(user => (
                            <tr key={user.id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.plan}</td>
                                <td>{user.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};