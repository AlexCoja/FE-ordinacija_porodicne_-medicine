import type { ReactNode } from 'react';

import AnalyticsTwoToneIcon from '@mui/icons-material/AnalyticsTwoTone';

import SmartToyTwoToneIcon from '@mui/icons-material/SmartToyTwoTone';
import { Settings } from '@mui/icons-material';

import { useSelector } from '@/store';
export interface MenuItem {
  link?: string;
  icon?: ReactNode;
  badge?: string;
  badgeTooltip?: string;

  items?: MenuItem[];
  name: string;
}

export interface MenuItems {
  items: MenuItem[];
  heading: string;
}

const menuItems = () => {
  const currentUserRole = useSelector((state) => state.userInfo.role);

  const sideBarItems: MenuItems[] = [
    {
      heading: 'General',
      items: [
        {
          name: 'Dashboard',
          icon: SmartToyTwoToneIcon,
          link: `${
            currentUserRole === 'Admin'
              ? '/dashboards/admin'
              : '/dashboards/user'
          }`
          // badge: '',
          // badgeTooltip: 'View Dashboard content'
        },
        {
          name: 'My transactions',
          link: '/dashboards/user/transactions',
          icon: AnalyticsTwoToneIcon
        },
        {
          name: 'Settings',
          icon: Settings,
          items: [
            {
              name: 'General',
              link: '/dashboards/settings'
            },
            {
              name: 'KYC Settings',
              link: '/dashboards/settings/kyc-settings'
            }
          ]
        }
      ]
    }
  ];

  return sideBarItems;
};

export default menuItems;
