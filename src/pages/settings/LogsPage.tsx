import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const LogsPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>System Logs</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Timestamp</th>
                            <th>Level</th>
                            <th>Message</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_DATA.systemLogs.map((log, index) => (
                            <tr key={index}>
                                <td>{log.timestamp}</td>
                                <td>{log.level}</td>
                                <td>{log.message}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};