import { Box, Card, Typography, styled } from '@mui/material';
import Link from '@/components/ThemeComponents/Link';
import { FOOTER_TITLE } from './Footer.constants';

const FooterWrapper = styled(Card)(
  ({ theme }) => `
        border-radius: 0;
       position: fixed;
       bottom:0;
       width: 100%;
       z-index: 1000;

       @media (min-width: ${theme.breakpoints.values.lg}px) {
        width:calc(100% - 276px);
    }
`
);

function Footer() {
  return (
    <FooterWrapper className="footer-wrapper">
      <Box
        py={2}
        px={4}
        display={{ xs: 'block', md: 'flex' }}
        alignItems="center"
        textAlign={{ xs: 'center', md: 'left' }}
        justifyContent="space-between"
      >
        <Box>
          <Typography variant="subtitle1">{FOOTER_TITLE}</Typography>
        </Box>
        <Typography
          sx={
            {
              // pt: { xs: 2, md: 0 }
            }
          }
          variant="subtitle1"
        >
          <Link
            href="/terms-of-use"
            target="_blank"
            rel="noopener noreferrer"
            mr={2}
          >
            Terms of use
          </Link>
          <Link
            href="/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Privacy policy
          </Link>
        </Typography>
      </Box>
    </FooterWrapper>
  );
}

export default Footer;
