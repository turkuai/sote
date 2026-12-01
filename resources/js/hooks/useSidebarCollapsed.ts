/** - Checks whether the sidebar,  where ever it was integrated is open or not. 
    - Contains operations to toggle the side bar */

import { useState } from 'react';

export const useSideBarCollapsed = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
    typeof window !== 'undefined' ? localStorage.getItem('sidebar_collapsed') === 'true' : false,
  );

  const toggleCollapsed = () => {
    setSidebarCollapsed((c) => {
      const next = !c;
      localStorage.setItem('sidebar_collapsed', String(next));
      return next;
    });
  };

  return { sidebarCollapsed, toggleCollapsed };
};
