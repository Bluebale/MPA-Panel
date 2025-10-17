import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const InfluencersPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Influencer Management</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Influencer Name</th>
                            <th>Platform</th>
                            <th>Followers</th>
                            <th>Active Campaign</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_DATA.influencers.map(inf => (
                            <tr key={inf.id}>
                                <td>{inf.name}</td>
                                <td>{inf.platform}</td>
                                <td>{inf.followers}</td>
                                <td>{inf.campaign}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};