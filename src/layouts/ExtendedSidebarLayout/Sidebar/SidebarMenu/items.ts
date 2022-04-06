import type { ReactNode } from 'react';
import { Settings } from '@mui/icons-material';

// Icons //
import AnalyticsTwoToneIcon from '@mui/icons-material/AnalyticsTwoTone';
import MoneyTwoToneIcon from '@mui/icons-material/MoneyTwoTone';
import ListTwoToneIcon from '@mui/icons-material/ListTwoTone';
import WebTwoToneIcon from '@mui/icons-material/WebTwoTone';
import UserIcon from '@mui/icons-material/VerifiedUserTwoTone';
import SmartToyTwoToneIcon from '@mui/icons-material/SmartToyTwoTone';

// Utility //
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

  if (currentUserRole === 'AdminReader') {
    const sideBarItems: MenuItems[] = [
      {
        heading: 'General',
        items: [
          {
            name: 'Dashboard',
            icon: SmartToyTwoToneIcon,
            link: '/dashboards/admin'
          },
          {
            name: 'All Transactions',
            link: '/dashboards/admin/all-transactions',
            icon: MoneyTwoToneIcon
          },
          {
            name: 'User Management',
            link: '/dashboards/admin/user-management',
            icon: UserIcon
          },
          {
            name: 'Reports',
            icon: AnalyticsTwoToneIcon,
            items: [
              {
                name: 'Users Report',
                link: '/dashboards/admin/reports/user-reports',
                icon: AnalyticsTwoToneIcon
              },
              {
                name: 'Transactions Report',
                link: '/dashboards/admin/reports/transaction-reports',
                icon: AnalyticsTwoToneIcon
              }
            ]
          },
          {
            name: 'Settings',
            icon: Settings,
            items: [
              {
                name: '2FA Settings',
                link: '/dashboards/settings/two-factor-settings'
              },
              {
                name: 'Change Password',
                link: '/dashboards/settings/change-password-settings'
              }
            ]
          }
        ]
      }
    ];
    return sideBarItems;
  } else {
    if (currentUserRole === 'AdminEditor') {
      const sideBarItems: MenuItems[] = [
        {
          heading: 'General',
          items: [
            {
              name: 'Dashboard',
              icon: SmartToyTwoToneIcon,
              link: '/dashboards/admin'
            },
            {
              name: 'All Transactions',
              link: '/dashboards/admin/all-transactions',
              icon: MoneyTwoToneIcon
            },
            {
              name: 'Properties',
              link: '/dashboards/admin/properties',
              icon: ListTwoToneIcon
            },
            {
              name: 'Address pool',
              link: '/dashboards/admin/address-pool',
              icon: WebTwoToneIcon
            },
            {
              name: 'User Management',
              link: '/dashboards/admin/user-management',
              icon: UserIcon
            },
            {
              name: 'Reports',
              icon: AnalyticsTwoToneIcon,
              items: [
                {
                  name: 'Users Report',
                  link: '/dashboards/admin/reports/user-reports',
                  icon: AnalyticsTwoToneIcon
                },
                {
                  name: 'Transactions Report',
                  link: '/dashboards/admin/reports/transaction-reports',
                  icon: AnalyticsTwoToneIcon
                }
              ]
            },
            {
              name: 'Settings',
              icon: Settings,
              items: [
                {
                  name: '2FA Settings',
                  link: '/dashboards/settings/two-factor-settings'
                },
                {
                  name: 'Change Password',
                  link: '/dashboards/settings/change-password-settings'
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
          heading: 'General',
          items: [
            {
              name: 'Dashboard',
              icon: SmartToyTwoToneIcon,
              link: '/dashboards/user'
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
                  name: '2FA Settings',
                  link: '/dashboards/settings/two-factor-settings'
                },
                {
                  name: 'KYC Settings',
                  link: '/dashboards/settings/kyc-settings'
                },
                {
                  name: 'Change Password',
                  link: '/dashboards/settings/change-password-settings'
                }
              ]
            }
          ]
        }
      ];
      return sideBarItems;
    }
  }
};

export default menuItems;
