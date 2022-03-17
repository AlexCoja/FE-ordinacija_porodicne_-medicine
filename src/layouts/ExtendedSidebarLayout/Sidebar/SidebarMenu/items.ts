import type { ReactNode } from 'react';

import AnalyticsTwoToneIcon from '@mui/icons-material/AnalyticsTwoTone';

import SmartToyTwoToneIcon from '@mui/icons-material/SmartToyTwoTone';
import { Person, Settings } from '@mui/icons-material';

import jwtDecode from 'jwt-decode';
import { CurrentUser } from '@/services/api/api.types';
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
  const jwtToken = localStorage.getItem('accessToken');
  const currentUser: CurrentUser = jwtDecode(jwtToken);

  const sideBarItems: MenuItems[] = [
    {
      heading: 'General',
      items: [
        {
          name: 'Dashboard',
          icon: SmartToyTwoToneIcon,
          link: `${
            currentUser.role === 'Admin'
              ? '/dashboards/admin'
              : '/dashboards/user'
          }`
          // badge: '',
          // badgeTooltip: 'View Dashboard content'
        },
        {
          name: 'User Management',
          link: '/dashboards/userManagement',
          icon: AnalyticsTwoToneIcon
        },
        {
          name: 'Profile Settings',
          link: `${
            currentUser.role === 'Admin'
              ? '/dashboards/admin/profileSettings'
              : '/dashboards/user/profileSettings'
          }`,
          icon: Person
        },
        {
          name: 'Settings',
          icon: Settings,
          link: `${
            currentUser.role === 'Admin'
              ? '/dashboards/admin/settings'
              : '/dashboards/user/settings'
          }`
        }
      ]
    }
  ];

  return sideBarItems;
};

export default menuItems;
