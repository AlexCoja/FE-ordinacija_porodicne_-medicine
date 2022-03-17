import type { FC, ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { useAuth } from 'src/hooks/useAuth';
import jwt_decode from 'jwt-decode';
import { CurrentUserData } from './guest.types';

interface GuestProps {
  children: ReactNode;
}

export const Guest: FC<GuestProps> = (props) => {
  const { children } = props;
  const auth = useAuth();
  const router = useRouter();
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (!router.isReady) {
      return;
    }

    if (auth.isAuthenticated) {
      const accessToken = window.localStorage.getItem('accessToken');
      if (accessToken) {
        const currentUser: CurrentUserData = jwt_decode(accessToken);
        if (currentUser.role === 'Admin') {
          router.push('/dashboards/admin');
        } else {
          router.push('/dashboards/user');
        }
      }
    } else {
      setVerified(true);
    }
  }, [router.isReady]);

  if (!verified) {
    return null;
  }

  return <>{children}</>;
};

Guest.propTypes = {
  children: PropTypes.node
};
