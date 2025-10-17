import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const ThemeControlPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Theme Control</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Theme Name</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_DATA.themes.map(theme => (
                            <tr key={theme.id}>
                                <td>{theme.name}</td>
                                <td>{theme.active ? 'Active' : 'Inactive'}</td>
                                <td>
                                    {!theme.active && <button className="button">Activate</button>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};