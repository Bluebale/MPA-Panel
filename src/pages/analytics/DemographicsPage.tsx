import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const DemographicsPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>User Demographics</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Country</th>
                            <th>Number of Users</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_DATA.demographics.map(country => (
                            <tr key={country.country}>
                                <td>{country.country}</td>
                                <td>{country.users.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};