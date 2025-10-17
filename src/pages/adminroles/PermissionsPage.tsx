import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const PermissionsPage = () => {
    return (
        <div>
            <h3 style={{ marginTop: 0 }}>Role Permissions</h3>
            {Object.entries(MOCK_DATA.rolePermissions).map(([role, permissions]) => (
                <div key={role} className="card">
                    <h4>{role}</h4>
                    <ul>
                        {permissions.map((p, i) => <li key={i}>{p}</li>)}
                    </ul>
                </div>
            ))}
        </div>
    );
};
