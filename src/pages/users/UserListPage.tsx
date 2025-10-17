import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

const UserList = ({ users }: { users: any[] }) => {
    const styles = {
        statusBadge: { padding: '0.25rem 0.6rem', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 500 },
        statusActive: { backgroundColor: 'rgba(25, 135, 84, 0.1)', color: '#198754' },
        statusSuspended: { backgroundColor: 'rgba(220, 53, 69, 0.1)', color: '#dc3545' },
    };

    return (
        <div className="table-container">
            <table style={{width: '100%'}}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Plan</th>
                        <th>Status</th>
                        <th>Joined</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.plan}</td>
                            <td>
                                <span style={{ ...styles.statusBadge, ...(user.status === 'Active' ? styles.statusActive : styles.statusSuspended) }}>
                                    {user.status}
                                </span>
                            </td>
                            <td>{user.joined}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export const UserListPage = () => {
    return (
        <div className="card">
             <UserList users={MOCK_DATA.users} />
        </div>
    );
};