import React, { useState } from 'react';
import { ROLES } from '../../constants';

export const LoginPage = ({ onLogin }: { onLogin: (role: string) => void }) => {
    const [selectedRole, setSelectedRole] = useState(ROLES.SUPER_ADMIN);

    const styles = {
        loginContainer: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', minHeight: '100vh' } as React.CSSProperties,
        loginBox: { width: '100%', maxWidth: '400px', padding: '2.5rem', backgroundColor: 'var(--background-primary)', borderRadius: '10px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow)' },
        title: { fontSize: '1.5rem', color: 'var(--accent-primary)', textAlign: 'center', margin: '0 0 2rem 0.5rem', fontWeight: 600 } as React.CSSProperties,
    };

    return (
        <div style={styles.loginContainer}>
            <div style={styles.loginBox}>
                <h1 style={styles.title}>Meal Planner Pro</h1>
                <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '2rem' }}>
                    Select a role to sign in to the admin panel.
                </p>
                <label htmlFor="role-select" style={{ marginBottom: '0.5rem', display: 'block' }}>Role</label>
                <select id="role-select" className="input" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)} >
                    {Object.values(ROLES).map(role => (<option key={role} value={role}>{role}</option>))}
                </select>
                <button className="button" onClick={() => onLogin(selectedRole)} style={{ width: '100%', marginTop: '1rem' }}>
                    Sign In
                </button>
            </div>
        </div>
    );
};
