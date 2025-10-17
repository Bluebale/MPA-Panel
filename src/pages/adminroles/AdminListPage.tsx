import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const AdminListPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Admin List</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Last Login</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_DATA.admins.map(admin => (
                            <tr key={admin.id}>
                                <td>{admin.name}</td>
                                <td>{admin.email}</td>
                                <td>{admin.role}</td>
                                <td>{admin.lastLogin}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};