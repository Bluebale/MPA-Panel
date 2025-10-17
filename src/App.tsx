import React, { useState, useMemo, useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Breadcrumbs } from './components/layout/Breadcrumbs';
import { LoginPage } from './components/auth/LoginPage';
import { PageContent } from './pages/PageContent';
import { ROLES, PAGES, PERMISSIONS } from './constants';

const App = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentRole, setCurrentRole] = useState(ROLES.SUPER_ADMIN);
    const [currentPage, setCurrentPage] = useState('DASHBOARD/CHARTS');
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(window.innerWidth < 768);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            const isMobile = window.innerWidth < 768;
            setIsSidebarCollapsed(isMobile);
            if (!isMobile) {
                setIsMobileOpen(false); // Close mobile overlay if resizing to desktop
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const accessiblePages = useMemo(() => 
        Object.keys(PAGES).filter(page => PERMISSIONS[page]?.includes(currentRole)), 
        [currentRole]
    );

    const handleLogin = (role: string) => {
        const newRole = role || ROLES.SUPER_ADMIN;
        setCurrentRole(newRole);
        const firstAccessiblePage = Object.keys(PAGES).find(p => PERMISSIONS[p]?.includes(newRole));
        
        if (firstAccessiblePage) {
            const firstSubPage = PAGES[firstAccessiblePage].subPages ? Object.keys(PAGES[firstAccessiblePage].subPages)[0] : null;
            setCurrentPage(firstSubPage ? `${firstAccessiblePage}/${firstSubPage}` : firstAccessiblePage);
        } else {
            setCurrentPage('DASHBOARD/CHARTS'); // Fallback
        }
        setIsLoggedIn(true);
    };
    
    const handleLogout = () => setIsLoggedIn(false);

    const handleNavigate = (page: string) => {
        setCurrentPage(page);
        if (window.innerWidth < 768) {
            setIsMobileOpen(false);
        }
    };

    const toggleSidebar = () => {
        if (window.innerWidth < 768) {
            setIsMobileOpen(!isMobileOpen);
        } else {
            setIsSidebarCollapsed(!isSidebarCollapsed);
        }
    };
    
    if (!isLoggedIn) {
        return <LoginPage onLogin={handleLogin} />;
    }

    const isEffectivelyCollapsed = window.innerWidth >= 768 ? isSidebarCollapsed : !isMobileOpen;
    const isMenuOpen = isMobileOpen || (window.innerWidth >= 768 && !isSidebarCollapsed);

    const styles = {
        mainContent: { 
            flex: 1, 
            transition: 'margin-left 0.3s ease-in-out', 
            display: 'flex', 
            flexDirection: 'column' as 'column', 
            marginLeft: isSidebarCollapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)' 
        },
        // FIX: Explicitly cast `overflowY` to `auto` to match `CSSProperties` type.
        pageContent: { padding: '2rem', flex: 1, overflowY: 'auto' as 'auto' },
        backdrop: {
            // FIX: Explicitly cast `position` to `fixed` to match `CSSProperties` type.
            position: 'fixed' as 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            zIndex: 99,
            display: isMobileOpen ? 'block' : 'none'
        }
    };

    return (
        <>
            <div style={styles.backdrop} onClick={() => setIsMobileOpen(false)}></div>
            <Sidebar 
                isCollapsed={isEffectivelyCollapsed} 
                accessiblePages={accessiblePages} 
                currentPage={currentPage} 
                onNavigate={handleNavigate} 
                onLogout={handleLogout} 
            />
            <main style={styles.mainContent} className="main-content">
                <Header 
                    currentRole={currentRole} 
                    onToggleSidebar={toggleSidebar}
                    isMenuOpen={isMenuOpen}
                />
                <div style={styles.pageContent} className="page-padding">
                    <Breadcrumbs pageKey={currentPage} />
                    <PageContent pageKey={currentPage} />
                </div>
            </main>
        </>
    );
};

export default App;