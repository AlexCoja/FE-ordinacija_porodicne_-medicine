import React from 'react';
import Link from 'next/link';
import { HeaderNavStyles } from './HeaderNav.styles';
import { HEADER_NAV_LINKS } from './HeaderNav.constants';
import router from 'next/router';

export const HeaderNav = () => {
  // const activateNavHandler = function () {
  //   props.showMenuFunction();
  // };
  return (
    <HeaderNavStyles.Ul>
      {HEADER_NAV_LINKS.map((link) => (
        <Link key={link.name} href={link.path}>
          <a
            className={router.pathname === link.path ? 'active' : ''}
            target={link.newTab ? '_blank' : '_self'}
          >
            {link.name}
          </a>
        </Link>
      ))}
    </HeaderNavStyles.Ul>
  );
};
