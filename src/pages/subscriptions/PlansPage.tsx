import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const PlansPage = () => {
    return (
        <div>
            <h3 style={{ marginTop: 0 }}>Subscription Plans</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {MOCK_DATA.subscriptionPlans.map(plan => (
                    <div className="card" key={plan.id}>
                        <h4>{plan.name}</h4>
                        <p style={{fontSize: '1.5rem', fontWeight: 'bold'}}>{plan.price}</p>
                        <ul>
                            {plan.features.map((feature, i) => <li key={i}>{feature}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};
