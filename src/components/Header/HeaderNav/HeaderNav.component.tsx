import React from 'react';
import Link from 'next/link';
import { HeaderNavStyles } from './HeaderNav.styles';

export const HeaderNav = () => {
  const HeaderNavLinks = [
    {
      name: 'Home',
      path: '/'
    },

    {
      name: 'Our team',
      path: '/our-team'
    },

    {
      name: 'News and PR',
      path: '/blog'
    },
    {
      name: 'Whitepaper',
      path: 'https://madebyigor.com/'
    }
  ];
  return (
    <HeaderNavStyles.Ul>
      {HeaderNavLinks.map((link) => (
        <Link href={link.path}>
          <a> {link.name}</a>
        </Link>
      ))}
    </HeaderNavStyles.Ul>
  );
};
