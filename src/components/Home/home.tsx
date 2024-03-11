import { useRouter } from 'next/router';
import { ButtonDashPrimary } from '../UI/ButtonDashPrimary';
import { Heading } from '../UI/Heading';
import { MainWrapper, WelcomeLogo } from './styles';
import logo from '@/public/medical_logo.png';

export const Home = () => {
  const router = useRouter();

  return (
    <MainWrapper>
      <WelcomeLogo src={logo} alt="..." />
      <Heading as="h1" size="xl" style={{ marginBottom: '10rem' }}>
        {'Kuća Zdravlja Ličanin'}
      </Heading>
      <ButtonDashPrimary
        onClick={() => {
          router.push('/dashboard/zakazani-pregledi');
        }}
      >
        Prijavi se
      </ButtonDashPrimary>
    </MainWrapper>
  );
};
