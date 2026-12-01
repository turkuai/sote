import { useState } from 'react';
import { Outlet, useLocation, useNavigate, useOutletContext } from 'react-router-dom';
import './Admin.css';

import { useSideBarCollapsed } from '@/hooks/useSidebarCollapsed';
import { useTranslation } from 'react-i18next';
import { useUserManagement } from '../hooks/useUserManagement';
import { TabConfig } from '../utils/tabConfig';
import HomeTabs from './HomeTabs';
import MobileNav from './MobileNav';

export default function HomePage() {
  const { currentUser, handleLogout, isMobile } = useOutletContext<{
    currentUser: any;
    handleLogout: () => void;
    isMobile: boolean;
  }>();

  const { t } = useTranslation();
  const navigate = useNavigate();
  const urlTab = useLocation().pathname.split('/')[2];
  const [userQuery, setUserQuery] = useState('');
  const [groupQuery, setGroupQuery] = useState('');
  const { sidebarCollapsed, toggleCollapsed } = useSideBarCollapsed(); //sidebar functionalities

  const {
    handlers: { handleDeleteUser },
  } = useUserManagement();

  // Default tab based on role
  const defaultTab = currentUser?.role_type === 'admin' || currentUser?.role_type === 'manager' ? 'users' : 'settings';

  // URL controls active tab
  const activeTab = urlTab || defaultTab;

  const handleTabClick = (tab: string) => {
    navigate(`/home/${tab}`);
  };

  const tabs = TabConfig.getTabs(currentUser, isMobile);

  return (
    <>
      {/* Desktop: Sidebar + Content */}
      <main className="admin-body hide-on-mobile">
        <HomeTabs
          tabs={tabs}
          activeTab={activeTab}
          onTabClick={handleTabClick}
          getTabLabel={(tab) => TabConfig.getTabLabel(tab, t)}
          renderTabIcon={TabConfig.renderTabIcon}
          collapsed={sidebarCollapsed}
          onToggleCollapse={toggleCollapsed}
        />

        <div className="admin-content-area">
          <div className="admin-content-card">
            <Outlet context={{ currentUser, handleLogout, isMobile, userQuery, setUserQuery, handleDeleteUser, groupQuery, setGroupQuery }} />
          </div>
        </div>
      </main>

      {/* Mobile Bottom Tab Bar */}
      {isMobile && (
        <main className="admin-body">
          <MobileNav tabs={tabs} activeTab={activeTab} onTabClick={handleTabClick} />
          <div className="admin-content-area">
            <div className="admin-content-card">
              <Outlet context={{ currentUser, handleLogout, isMobile, userQuery, setUserQuery, handleDeleteUser, groupQuery, setGroupQuery }} />
            </div>
          </div>
        </main>
      )}
    </>
  );
}
