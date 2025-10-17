import React, { useState } from 'react';
import { PAGES } from '../../constants';
import { Icon } from '../common/Icon';

interface SidebarProps {
    isCollapsed: boolean;
    accessiblePages: string[];
    currentPage: string;
    onNavigate: (page: string) => void;
    onLogout: () => void;
}

export const Sidebar = ({ isCollapsed, accessiblePages, currentPage, onNavigate, onLogout }: SidebarProps) => {
    const [openMenu, setOpenMenu] = useState(currentPage.split('/')[0]);
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);
    
    const handleParentClick = (key: string) => {
        setOpenMenu(openMenu === key ? null : key);
        if (!PAGES[key].subPages) {
            onNavigate(key);
        } else {
            const firstSubKey = Object.keys(PAGES[key].subPages)[0];
            onNavigate(`${key}/${firstSubKey}`);
        }
    };

    const styles = {
        sidebar: { 
            backgroundColor: 'var(--background-primary)', 
            height: '100vh', 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            zIndex: 100,
            borderRight: '1px solid var(--border-color)', 
            transition: 'width 0.3s ease-in-out',
            width: isCollapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
            display: 'flex',
            flexDirection: 'column',
        } as React.CSSProperties,
        logoContainer: { 
            padding: '1.5rem', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: isCollapsed ? 'center' : 'flex-start',
            gap: '0.5rem',
            borderBottom: '1px solid var(--border-color)',
            minHeight: '81px' // Match header height
        },
        logoText: { 
            fontWeight: 'bold', 
            fontSize: '1.1rem', 
            whiteSpace: 'nowrap',
            opacity: isCollapsed ? 0 : 1,
            transition: 'opacity 0.2s ease-in-out',
            color: 'var(--accent-primary)',
        },
        navList: { 
            listStyle: 'none', 
            padding: '1rem', 
            margin: 0,
            // FIX: Explicitly cast `overflowY` to `auto` to match `CSSProperties` type.
            overflowY: 'auto' as 'auto',
            flex: 1,
        },
        navItem: {
            display: 'flex',
            flexDirection: 'column',
            marginBottom: '0.5rem',
        } as React.CSSProperties,
        navLink: { 
            display: 'flex', 
            alignItems: 'center', 
            padding: '0.75rem', 
            borderRadius: '8px', 
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            transition: 'all 0.2s ease-in-out',
            justifyContent: isCollapsed ? 'center' : 'flex-start',
        },
        navText: {
            marginLeft: '1rem',
            whiteSpace: 'nowrap',
            opacity: isCollapsed ? 0 : 1,
            transition: 'opacity 0.2s ease-in-out 0.1s',
        },
        subMenu: {
            listStyle: 'none',
            paddingLeft: isCollapsed ? '0' : '2rem',
            maxHeight: '1000px', // Arbitrary large value
            overflow: 'hidden',
            transition: 'max-height 0.3s ease-in-out, padding 0.3s ease-in-out',
        },
        subLink: {
            padding: '0.5rem 0.75rem',
            display: 'block',
            borderRadius: '5px',
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            whiteSpace: 'nowrap',
            opacity: isCollapsed ? 0 : 1,
            transition: 'all 0.2s ease-in-out',
            cursor: 'pointer',
        },
        logoutButton: {
            background: 'none',
            border: 'none',
            width: '100%',
            // FIX: Explicitly cast `textAlign` to `left` to match `CSSProperties` type.
            textAlign: 'left' as 'left',
            padding: '1rem',
            borderTop: '1px solid var(--border-color)',
            marginTop: 'auto',
        }
    };

    const currentMainPage = currentPage.split('/')[0];

    return (
        <aside style={styles.sidebar}>
            <div style={styles.logoContainer}>
                <img src="https://i.imgur.com/3Z4Q5g6.png" alt="Logo" width="32" height="32" />
                {!isCollapsed && <span style={styles.logoText}>Meal Planner Pro</span>}
            </div>
            <ul style={styles.navList}>
                {accessiblePages.map(key => {
                    const page = PAGES[key];
                    const isActiveParent = currentMainPage === key;
                    const hasSubPages = !!page.subPages;
                    const isMenuOpen = openMenu === key;
                    const isHovered = hoveredItem === key;
                    
                    return (
                        <li key={key} style={styles.navItem}>
                            <a
                                style={{
                                    ...styles.navLink, 
                                    backgroundColor: isActiveParent || isHovered ? 'var(--background-secondary)' : 'transparent', 
                                    color: isActiveParent || isHovered ? 'var(--accent-primary)' : 'var(--text-secondary)'
                                }}
                                onClick={() => handleParentClick(key)}
                                onMouseEnter={() => setHoveredItem(key)}
                                onMouseLeave={() => setHoveredItem(null)}
                            >
                                <Icon name={page.icon} />
                                {!isCollapsed && <span style={styles.navText}>{page.name}</span>}
                                {!isCollapsed && hasSubPages && <span style={{ marginLeft: 'auto', transform: isMenuOpen ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}><Icon name="CHEVRON_RIGHT" size={16}/></span>}
                            </a>
                            {hasSubPages && (
                                <ul style={{...styles.subMenu, maxHeight: isMenuOpen && !isCollapsed ? '1000px' : '0'}}>
                                    {Object.entries(page.subPages).map(([subKey, subName]) => {
                                        const subPageKey = `${key}/${subKey}`;
                                        const isActiveChild = currentPage === subPageKey;
                                        const isHoveredChild = hoveredItem === subPageKey;

                                        return (
                                            <li key={subKey} style={{ listStyle: 'none' }}>
                                                <a 
                                                    style={{
                                                        ...styles.subLink, 
                                                        backgroundColor: isActiveChild || isHoveredChild ? 'var(--background-secondary)' : 'transparent', 
                                                        color: isActiveChild || isHoveredChild ? 'var(--accent-primary)' : 'var(--text-secondary)', 
                                                        fontWeight: isActiveChild ? 600 : 400
                                                    }}
                                                    onClick={(e) => { e.stopPropagation(); onNavigate(subPageKey); }}
                                                    onMouseEnter={() => setHoveredItem(subPageKey)}
                                                    onMouseLeave={() => setHoveredItem(null)}
                                                >
                                                    {/* FIX: Cast `subName` to string as its type is inferred as unknown. */}
                                                    {subName as string}
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </li>
                    );
                })}
            </ul>

            <button 
                style={{
                    ...styles.logoutButton, 
                    ...styles.navLink,
                    backgroundColor: hoveredItem === 'logout' ? 'var(--background-secondary)' : 'transparent',
                    color: hoveredItem === 'logout' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                }} 
                onClick={onLogout}
                onMouseEnter={() => setHoveredItem('logout')}
                onMouseLeave={() => setHoveredItem(null)}
            >
                <Icon name="LOGOUT" />
                {!isCollapsed && <span style={styles.navText}>Logout</span>}
            </button>
        </aside>
    );
};