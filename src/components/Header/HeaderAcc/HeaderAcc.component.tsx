import React from 'react';
import Link from 'next/link';
import { HeaderAccStyles } from './HeaderAcc.styles';

export const HeaderAcc = () => {
  return (
    <HeaderAccStyles.Wrapper>
      <Link href="/">
        <HeaderAccStyles.SignUp>Sign Up</HeaderAccStyles.SignUp>
      </Link>
      <Link href="/">
        <HeaderAccStyles.SignIn>Sign In</HeaderAccStyles.SignIn>
      </Link>
    </HeaderAccStyles.Wrapper>
  );
};
