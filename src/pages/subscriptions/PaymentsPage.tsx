import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const PaymentsPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Payments</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>User ID</th>
                            <th>Amount</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_DATA.payments.map(payment => (
                            <tr key={payment.id}>
                                <td>{payment.userId}</td>
                                <td>{payment.amount}</td>
                                <td>{payment.date}</td>
                                <td>{payment.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};