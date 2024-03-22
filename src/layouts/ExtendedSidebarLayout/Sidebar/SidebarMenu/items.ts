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
  const getData = localStorage.getItem('korisnikInfo');
  const korisnikInfo = getData ? JSON.parse(getData) : null;

  if (korisnikInfo?.ulogaKorisnika === 'sestra') {
    const sideBarItems: MenuItems[] = [
      {
        heading: 'Kuća Zdravlja Ličanin',
        items: [
          {
            name: 'Dashboard',
            icon: SmartToyTwoToneIcon,
            link: '/dashboard'
          },
          {
            name: 'Podaci ambulante',
            icon: AnalyticsTwoToneIcon,
            items: [
              {
                name: 'Lista Doktora',
                link: '/dashboard/doktori',
                icon: AnalyticsTwoToneIcon
              },
              {
                name: 'Lista Sestara',
                link: '/dashboard/sestre',
                icon: AnalyticsTwoToneIcon
              },
              {
                name: 'Lista Pacijenata',
                link: '/dashboard/pacijenti',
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
        heading: 'Kuća Zdravlja Ličanin',
        items: [
          {
            name: 'Dashboard',
            icon: SmartToyTwoToneIcon,
            link: '/dashboard'
          },
          {
            name: 'Doktorska sekcija',
            icon: AnalyticsTwoToneIcon,
            items: [
              {
                name: 'Obavi pregled',
                link: '/dashboard/obavi-pregled',
                icon: AnalyticsTwoToneIcon
              },
              {
                name: 'Obavljeni pregledi',
                link: '/dashboard/obavljeni-pregledi',
                icon: AnalyticsTwoToneIcon
              }
            ]
          },
          {
            name: 'Podaci ambulante',
            icon: AnalyticsTwoToneIcon,
            items: [
              {
                name: 'Lista Doktora',
                link: '/dashboard/doktori',
                icon: AnalyticsTwoToneIcon
              },
              {
                name: 'Lista Sestara',
                link: '/dashboard/sestre',
                icon: AnalyticsTwoToneIcon
              },
              {
                name: 'Lista Pacijenata',
                link: '/dashboard/pacijenti',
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
