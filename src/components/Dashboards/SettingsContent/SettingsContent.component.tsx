import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import jwtDecode from 'jwt-decode';

// Components //
import Text from '@/components/ThemeComponents/Text';
import SumsubWebSdk from '@sumsub/websdk-react';

// Hooks //
import { use2FV, useSumSub } from './hooks';
import { useTwoFactorAuthContext } from '@/contexts/TwoFactorAuthContext';

// Types //
import { CurrentUser } from '@/services/api/api.types';

// Assets //
import LockTwoToneIcon from '@mui/icons-material/LockTwoTone';
// import { VerifiedUserTwoTone } from '@mui/icons-material';

// Styles //
import SettingsContentStyles from './SettingsContent.styles';
import {
  Card,
  CardHeader,
  ListItemText,
  List,
  ListItem,
  Divider,
  Switch,
  ListItemAvatar,
  Grid
} from '@mui/material';

export const SettingsContent = () => {
  const [update2FV, { data: isEnabled }] = use2FV();
  const { is2FV } = useTwoFactorAuthContext();
  const [getSumSubAccessToken, { data: accessToken }] = useSumSub();

  const { t }: { t: any } = useTranslation();

  const [checked, setChecked] = useState(false);
  const [sumSubAccessToken, setSumSubAccessToken] = useState('');

  const jwtToken = localStorage.getItem('accessToken');
  const userInfo: CurrentUser = jwtDecode(jwtToken);

  const handleToggle = () => () => {
    if (!checked) {
      setChecked(true);
      update2FV();
    } else {
      setChecked(false);
      update2FV();
    }
  };

  useEffect(() => {
    if (is2FV && isEnabled) {
      setChecked(true);
    } else {
      setChecked(false);
    }
  }, [is2FV, isEnabled]);

  useEffect(() => {
    getSumSubAccessToken();
  }, []);

  useEffect(() => {
    if (accessToken) {
      console.log(
        '🚀 ~ file: SettingsContent.component.tsx ~ line 69 ~ useEffect ~ accessToken',
        accessToken.token
      );
      setSumSubAccessToken(accessToken.token);
    }
  }, [accessToken]);

  return (
    <Grid
      sx={{ px: 4, py: 6 }}
      container
      direction="row"
      justifyContent="center"
      alignItems="stretch"
      spacing={3}
    >
      <Grid item lg={6} xs={12}>
        <Card>
          <CardHeader title={t('Account Security')} />
          <Divider />
          <List disablePadding>
            <ListItem
              sx={{
                py: 2
              }}
            >
              <ListItemAvatar>
                {checked ? (
                  <SettingsContentStyles.AvatarWrapperSuccess>
                    <LockTwoToneIcon />
                  </SettingsContentStyles.AvatarWrapperSuccess>
                ) : (
                  <SettingsContentStyles.AvatarWrapperError>
                    <LockTwoToneIcon />
                  </SettingsContentStyles.AvatarWrapperError>
                )}
              </ListItemAvatar>
              <ListItemText
                primary={<Text color="black">{t('2FA Authentication')}</Text>}
                primaryTypographyProps={{
                  variant: 'body1',
                  fontWeight: 'bold',
                  color: 'textPrimary',
                  gutterBottom: true,
                  noWrap: true
                }}
                secondary={
                  checked ? (
                    <Text color="success">{t('Enabled')}</Text>
                  ) : (
                    <Text color="error">{t('Disabled')}</Text>
                  )
                }
                secondaryTypographyProps={{ variant: 'body2', noWrap: true }}
              />
              <Switch
                edge="end"
                color="primary"
                onChange={handleToggle()}
                checked={checked}
              />
            </ListItem>
            <Divider />
            {userInfo.role === 'User' ? (
              // <ListItem
              //   sx={{
              //     py: 2
              //   }}
              // >
              //   <ListItemAvatar>
              //     <SettingsContentStyles.AvatarWrapperSuccess>
              //       <VerifiedUserTwoTone />
              //     </SettingsContentStyles.AvatarWrapperSuccess>
              //   </ListItemAvatar>
              //   <ListItemText
              //     primary={<Text color="black">{t('KYC Authorization')}</Text>}
              //     primaryTypographyProps={{
              //       variant: 'body1',
              //       fontWeight: 'bold',
              //       color: 'textPrimary',
              //       gutterBottom: true,
              //       noWrap: true
              //     }}
              //     secondary={<Text color="success">{t('Active')}</Text>}
              //     secondaryTypographyProps={{ variant: 'body2', noWrap: true }}
              //   />
              // </ListItem>
              <SumsubWebSdk
                accessToken={sumSubAccessToken}
                expirationHandler={() => Promise.resolve(sumSubAccessToken)}
                config={{
                  // lang: 'ru-RU',
                  // email: applicantEmail,
                  // phone: applicantPhone,
                  // i18n: {
                  //   document: {
                  //     subTitles: {
                  //       IDENTITY: 'Upload a document that proves your identity'
                  //     }
                  //   }
                  // },
                  // onMessage: (type, payload) => {
                  //   console.log('WebSDK onMessage', type, payload);
                  // },
                  uiConf: {
                    customCssStr:
                      ':root {\n  --black: #000000;\n   --grey: #F5F5F5;\n  --grey-darker: #B2B2B2;\n  --border-color: #DBDBDB;\n}\n\np {\n  color: var(--black);\n  font-size: 16px;\n  line-height: 24px;\n}\n\nsection {\n  margin: 40px auto;\n}\n\ninput {\n  color: var(--black);\n  font-weight: 600;\n  outline: none;\n}\n\nsection.content {\n  background-color: var(--grey);\n  color: var(--black);\n  padding: 40px 40px 16px;\n  box-shadow: none;\n  border-radius: 6px;\n}\n\nbutton.submit,\nbutton.back {\n  text-transform: capitalize;\n  border-radius: 6px;\n  height: 48px;\n  padding: 0 30px;\n  font-size: 16px;\n  background-image: none !important;\n  transform: none !important;\n  box-shadow: none !important;\n  transition: all 0.2s linear;\n}\n\nbutton.submit {\n  min-width: 132px;\n  background: none;\n  background-color: var(--black);\n}\n\n.round-icon {\n  background-color: var(--black) !important;\n  background-image: none !important;\n}'
                  }
                  // onError: (error) => {
                  //   console.error('WebSDK onError', error);
                  // }
                }}
                options={{ addViewportTag: false, adaptIframeHeight: true }}
                onMessage={(type, payload) => {
                  console.log('onMessage', type, payload);
                }}
                onError={(data) => console.log('onError', data)}
              />
            ) : null}
          </List>
        </Card>
      </Grid>
    </Grid>
  );
};
