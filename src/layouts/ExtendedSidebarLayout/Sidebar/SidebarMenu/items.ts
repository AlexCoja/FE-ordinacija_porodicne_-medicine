import type { ReactNode } from 'react';

import AnalyticsTwoToneIcon from '@mui/icons-material/AnalyticsTwoTone';

import SmartToyTwoToneIcon from '@mui/icons-material/SmartToyTwoTone';
import { Person, Settings } from '@mui/icons-material';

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

const menuItems: MenuItems[] = [
  {
    heading: 'General',
    items: [
      {
        name: 'Dashboard',
        icon: SmartToyTwoToneIcon,
        link: '/dashboards/admin' //TODO: check role and load /admin or /user depending on incoming data
        // badge: '',
        // badgeTooltip: 'View Dashboard content'
      },
      {
        name: 'User Management',
        link: '/userManagement',
        icon: AnalyticsTwoToneIcon
      },
      {
        name: 'Profile Settings',
        link: '/profileSettings',
        icon: Person
      },
      {
        name: 'Settings',
        icon: Settings,
        link: '/settings'
      }
    ]
  }
];

export default menuItems;
