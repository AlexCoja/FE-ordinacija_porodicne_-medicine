import React from 'react';
import Link from 'next/link';
import { HeaderAccStyles } from './HeaderAcc.styles';
import { HEADER_ACC_LINKS } from './HeaderAcc.constants';

export const HeaderAcc = () => {
  return (
    <HeaderAccStyles.Wrapper>
      {HEADER_ACC_LINKS.map((myLink) => (
        <Link key={myLink.name} href={myLink.path}>
          <HeaderAccStyles.SignBtn>{myLink.name}</HeaderAccStyles.SignBtn>
        </Link>
      ))}
    </HeaderAccStyles.Wrapper>
  );
};
