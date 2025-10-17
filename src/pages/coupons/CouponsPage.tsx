import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const CouponsPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Coupon Management</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Coupon Code</th>
                            <th>Discount</th>
                            <th>Status</th>
                            <th>Redemptions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_DATA.coupons.map(coupon => (
                            <tr key={coupon.id}>
                                <td>{coupon.id}</td>
                                <td>{coupon.discount}</td>
                                <td>{coupon.status}</td>
                                <td>{coupon.redemptions}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};