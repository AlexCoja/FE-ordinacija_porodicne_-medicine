import type { ReactNode } from 'react';
import { Settings } from '@mui/icons-material';

// Icons //
import AnalyticsTwoToneIcon from '@mui/icons-material/AnalyticsTwoTone';
import SmartToyTwoToneIcon from '@mui/icons-material/SmartToyTwoTone';
import { ROLES } from '@/constants/roles';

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
  const getData = localStorage.getItem('userInfo');
  const userInfo = getData ? JSON.parse(getData) : null;

  if (userInfo?.userRole === ROLES.NURSE) {
    const sideBarItems: MenuItems[] = [
      {
        heading: 'Ličanin Health Center',
        items: [
          {
            name: 'Dashboard',
            icon: SmartToyTwoToneIcon,
            link: '/dashboard'
          },
          {
            name: 'Clinic data',
            icon: AnalyticsTwoToneIcon,
            items: [
              {
                name: 'Doctors',
                link: '/dashboard/doctors',
                icon: AnalyticsTwoToneIcon
              },
              {
                name: 'Nurses',
                link: '/dashboard/nurses',
                icon: AnalyticsTwoToneIcon
              },
              {
                name: 'Patients',
                link: '/dashboard/patients',
                icon: AnalyticsTwoToneIcon
              }
            ]
          }
        ]
      }
    ];
    return sideBarItems;
  } else {
    const sideBarItems: MenuItems[] = [
      {
        heading: 'Ličanin Health Center',
        items: [
          {
            name: 'Dashboard',
            icon: SmartToyTwoToneIcon,
            link: '/dashboard'
          },
          {
            name: 'Doctor section',
            icon: AnalyticsTwoToneIcon,
            items: [
              {
                name: 'New examination',
                link: '/dashboard/perform-examination',
                icon: AnalyticsTwoToneIcon
              },
              {
                name: 'Completed examinations',
                link: '/dashboard/completed-examinations',
                icon: AnalyticsTwoToneIcon
              }
            ]
          },
          {
            name: 'Clinic data',
            icon: AnalyticsTwoToneIcon,
            items: [
              {
                name: 'Doctors',
                link: '/dashboard/doctors',
                icon: AnalyticsTwoToneIcon
              },
              {
                name: 'Nurses',
                link: '/dashboard/nurses',
                icon: AnalyticsTwoToneIcon
              },
              {
                name: 'Patients',
                link: '/dashboard/patients',
                icon: AnalyticsTwoToneIcon
              }
            ]
          }
        ]
      }
    ];
    return sideBarItems;
  }
};

export default menuItems;
