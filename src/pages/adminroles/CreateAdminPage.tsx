import React from 'react';
import { ROLES } from '../../constants';

export const CreateAdminPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Create New Admin</h3>
            <div className="form-group">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" className="input" />
            </div>
             <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" className="input" />
            </div>
             <div className="form-group">
                <label htmlFor="role">Role</label>
                <select id="role" className="input">
                    {Object.values(ROLES).map(r => <option key={r} value={r}>{r}</option>)}
                </select>
            </div>
            <button className="button">Create Admin</button>
        </div>
    );
};