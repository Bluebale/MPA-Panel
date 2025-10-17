import React from 'react';
import { Icon } from '../common/Icon';

interface HeaderProps {
    onToggleSidebar: () => void;
    currentRole: string;
    isMenuOpen: boolean;
}

export const Header = ({ onToggleSidebar, currentRole, isMenuOpen }: HeaderProps) => {
    const styles = {
        header: { padding: '1.5rem 2rem', backgroundColor: 'var(--background-primary)', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } as React.CSSProperties,
        profile: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
        profileAvatar: { width: '40px', height: '40px', borderRadius: '50%' },
        profileName: { fontWeight: 600 },
        iconButton: { background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: 0 },
        searchBar: { display: 'flex', alignItems: 'center', position: 'relative', marginLeft: '1.5rem' } as React.CSSProperties,
        searchInput: { background: 'var(--background-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0.5rem 0.75rem 0.5rem 2.5rem', width: '300px', transition: 'all 0.2s' },
        searchIcon: { position: 'absolute', left: '0.75rem', color: 'var(--text-secondary)' } as React.CSSProperties,
        creditInfo: { fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' },
    };

    return (
        <header style={styles.header}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <button 
                    onClick={onToggleSidebar} 
                    className={`burger-button ${isMenuOpen ? 'open' : ''}`} 
                    aria-label="Toggle menu"
                >
                    <span />
                    <span />
                    <span />
                </button>
                <div style={styles.searchBar}>
                    <span style={styles.searchIcon}><Icon name="SEARCH" /></span>
                    <input type="text" placeholder="Search..." style={styles.searchInput} />
                </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                 <span style={styles.creditInfo}>Credits: 5,230</span>
                <button style={styles.iconButton} aria-label="Notifications"><Icon name="NOTIFICATION" /></button>
                <div style={styles.profile}>
                    <img src={`https://i.pravatar.cc/40?u=${currentRole}`} alt="User Avatar" style={styles.profileAvatar} />
                    <span style={styles.profileName}>{currentRole}</span>
                </div>
            </div>
        </header>
    );
};