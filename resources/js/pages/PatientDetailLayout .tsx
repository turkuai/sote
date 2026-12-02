import { useSideBarCollapsed } from '@/hooks/useSidebarCollapsed';
import { TabConfig } from '@/utils/tabConfig';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import HomeTabs from './HomeTabs';
import MobileNav from './MobileNav';

export default function PatientDetailLayout() {
  const { t } = useTranslation();
  const { isMobile } = useOutletContext<{
    handleLogout: () => void;
    isMobile: boolean;
  }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { patientId } = useParams<{ patientId: string }>();
  const { sidebarCollapsed, toggleCollapsed } = useSideBarCollapsed(); //sidebar functionalities

  const tabs = ['care-tree', 'info']; // your two tab keys
  const activeTab = location.pathname.includes('info') ? 'info' : 'care-tree';
  const handleTabClick = (tab: 'info' | 'care-tree') => {
    navigate(tab == 'info' ? `/patients/${patientId}/info` : `/patients/${patientId}`);
  };

  return (
    <>
      <main className="admin-body hide-on-mobile">
        {/* Desktop/large screen navigation sidebar */}
        <HomeTabs
          tabs={tabs}
          activeTab={activeTab}
          onTabClick={handleTabClick}
          getTabLabel={(tab) => TabConfig.getTabLabel(tab, t)}
          renderTabIcon={TabConfig.renderTabIcon}
          collapsed={sidebarCollapsed}
          onToggleCollapse={toggleCollapsed}
        />
        <Outlet />
      </main>

      {/* Mobile Bottom Tab Bar */}
      {isMobile && (
        <main className="admin-body">
          <Outlet />
          <MobileNav tabs={tabs} activeTab={activeTab} onTabClick={handleTabClick} />
        </main>
      )}
    </>
  );
}
