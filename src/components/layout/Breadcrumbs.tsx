import React from 'react';
import { getPageInfo } from '../../utils/helpers';
import { Icon } from '../common/Icon';

export const Breadcrumbs = ({ pageKey }: { pageKey: string }) => {
    const { main, sub } = getPageInfo(pageKey);
    if (!main) return null;

    const styles = {
        breadcrumbs: { marginBottom: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' },
        breadcrumbList: { display: 'flex', listStyle: 'none', margin: 0, padding: 0, gap: '0.5rem', alignItems: 'center' },
    };

    return (
        <nav style={styles.breadcrumbs} aria-label="breadcrumb">
            <ol style={styles.breadcrumbList}>
                <li>Home</li>
                {main && (
                    <>
                        <li style={{ color: 'var(--text-secondary)', display: 'flex' }}><Icon name="CHEVRON_RIGHT" /></li>
                        <li>{main}</li>
                    </>
                )}
                {sub && (
                     <>
                        <li style={{ color: 'var(--text-secondary)', display: 'flex' }}><Icon name="CHEVRON_RIGHT" /></li>
                        <li>{sub}</li>
                    </>
                )}
            </ol>
        </nav>
    );
};