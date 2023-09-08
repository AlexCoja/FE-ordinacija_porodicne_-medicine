import styled from 'styled-components';
import logo from '@/public/medical_logo.png';

const LogoWrapper = styled.div`
  width: 100%;
  img {
    width: 100%;
  }
`;

function Logo() {
  return (
    <LogoWrapper>
      <img src={logo} alt="" style={{ width: '200px', height: '100%' }} />
    </LogoWrapper>
  );
}

export default Logo;
