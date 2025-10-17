import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const AffiliatesPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Affiliate Tracking</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Affiliate Name</th>
                            <th>Commission</th>
                            <th>Clicks</th>
                            <th>Signups</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_DATA.affiliates.map(affiliate => (
                            <tr key={affiliate.id}>
                                <td>{affiliate.name}</td>
                                <td>{affiliate.commission}</td>
                                <td>{affiliate.clicks}</td>
                                <td>{affiliate.signups}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};