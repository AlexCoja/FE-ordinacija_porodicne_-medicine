import styled from 'styled-components';
import dexLogo from '@/public/static/images/logo/logo-primary.svg';

const LogoWrapper = styled.div`
  width: 100%;
  img {
    width: 100%;
  }
`;

function Logo() {
  return (
    <LogoWrapper>
      <img src={dexLogo} alt="" />
    </LogoWrapper>
  );
}

export default Logo;
