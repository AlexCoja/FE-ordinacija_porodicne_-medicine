import type { ReactNode } from 'react';
import { Settings } from '@mui/icons-material';

// Icons //
import AnalyticsTwoToneIcon from '@mui/icons-material/AnalyticsTwoTone';
import SmartToyTwoToneIcon from '@mui/icons-material/SmartToyTwoTone';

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
  const sideBarItems: MenuItems[] = [
    {
      heading: 'General',
      items: [
        {
          name: 'Zakazani pregledi',
          icon: SmartToyTwoToneIcon,
          link: '/dashboard/zakazani-pregledi'
        },
        {
          name: 'Doktor',
          link: '/dashboard/doktor',
          icon: AnalyticsTwoToneIcon
        }
      ]
    }
  ];
  return sideBarItems;
};

export default menuItems;
