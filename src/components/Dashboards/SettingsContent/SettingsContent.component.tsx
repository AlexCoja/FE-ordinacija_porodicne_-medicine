import { useEffect, useState } from 'react';

// Components //
import Text from '@/components/ThemeComponents/Text';
import SumsubWebSdk from '@sumsub/websdk-react';
import { ChangePassword } from '../ChangePassword';

// Hooks //
import { use2FV, useSumSub } from './hooks';
import { useSelector } from '@/store';
import { useSnackbar } from 'notistack';
import { useMediaQuery } from 'react-responsive';

// Constants //
import {
  ACCOUNT_SECURITY_LABEL,
  KYC_ACTIVATED_LABEL,
  KYC_VERIFY_LABEL,
  TWO_FACTOR_VERIFICATION_LABEL,
  TWO_FA_DISABLE_LABEL,
  TWO_FA_ENABLE_LABEL
} from './SettingsContent.constants';

// Assets //
import LockTwoToneIcon from '@mui/icons-material/LockTwoTone';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUserTwoTone';
import { SnsError } from '@sumsub/websdk/types/types';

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
  Grid,
  Slide
} from '@mui/material';

export const SettingsContent = () => {
  const [updateTwoFV] = use2FV();
  const [getSumSubAccessToken, { data: sumSubToken }] = useSumSub();
  const { enqueueSnackbar } = useSnackbar();

  const current2FValue = useSelector((state) => state.twoFactorAuth.is2FV);
  const currentUserRole = useSelector((state) => state.userInfo.role);
  const kycStatus = useSelector((state) => state.kycVerified.kycStatus);

  const [checked, setChecked] = useState(false);
  const isLargeScreen = useMediaQuery({
    query: '(min-width: 1200px)'
  });

  const handleToggle = () => () => {
    if (!checked) {
      setChecked(true);
      updateTwoFV(true);
    } else {
      setChecked(false);
      updateTwoFV(false);
    }
  };

  const onKYCMessageHandler = (type: string) => {
    enqueueSnackbar(`KYC message type: ${type}`, {
      variant: 'info',
      anchorOrigin: {
        vertical: 'bottom',
        horizontal: 'right'
      },
      autoHideDuration: 3000,
      TransitionComponent: Slide
    });
  };

  const onKYCErrorHandler = (errorData: SnsError) => {
    enqueueSnackbar(`KYC error data: ${errorData.error}`, {
      variant: 'error',
      anchorOrigin: {
        vertical: 'bottom',
        horizontal: 'right'
      },
      autoHideDuration: 10000,
      TransitionComponent: Slide
    });
  };
  console.log(sumSubToken);
  useEffect(() => {
    getSumSubAccessToken();
  }, []);

  useEffect(() => {
    if (current2FValue) {
      setChecked(true);
    } else {
      setChecked(false);
    }
  }, [current2FValue]);

  return (
    <Grid
      sx={isLargeScreen ? { px: 4, py: 6, mx: 4 } : { px: 2, py: 6 }}
      container
      direction="row"
      justifyContent="center"
      alignItems="stretch"
      spacing={3}
    >
      <Grid item lg={6} xs={12}>
        <Card>
          <CardHeader title={ACCOUNT_SECURITY_LABEL} />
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
                primary={
                  <Text color="black">{TWO_FACTOR_VERIFICATION_LABEL}</Text>
                }
                primaryTypographyProps={{
                  variant: 'body1',
                  fontWeight: 'bold',
                  color: 'textPrimary',
                  gutterBottom: true,
                  noWrap: true
                }}
                secondary={
                  checked ? (
                    <Text color="success">{TWO_FA_ENABLE_LABEL}</Text>
                  ) : (
                    <Text color="error">{TWO_FA_DISABLE_LABEL}</Text>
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
            {kycStatus === 'KycConfirmed' ? (
              <ListItem
                sx={{
                  py: 2
                }}
              >
                <ListItemAvatar>
                  <SettingsContentStyles.AvatarWrapperSuccess>
                    <VerifiedUserIcon />
                  </SettingsContentStyles.AvatarWrapperSuccess>
                </ListItemAvatar>
                <ListItemText
                  primary={<Text color="black">{KYC_VERIFY_LABEL}</Text>}
                  primaryTypographyProps={{
                    variant: 'body1',
                    fontWeight: 'bold',
                    color: 'textPrimary',
                    gutterBottom: true,
                    noWrap: true
                  }}
                  secondary={<Text color="success">{KYC_ACTIVATED_LABEL}</Text>}
                  secondaryTypographyProps={{
                    variant: 'body2',
                    noWrap: true
                  }}
                />
              </ListItem>
            ) : currentUserRole === 'User' && sumSubToken ? (
              <>
                <ListItem
                  sx={{
                    py: 2
                  }}
                >
                  <ListItemAvatar>
                    <SettingsContentStyles.AvatarWrapperSuccess>
                      <VerifiedUserIcon />
                    </SettingsContentStyles.AvatarWrapperSuccess>
                  </ListItemAvatar>
                  <ListItemText
                    primary={<Text color="black">{KYC_VERIFY_LABEL}</Text>}
                    primaryTypographyProps={{
                      variant: 'body1',
                      fontWeight: 'bold',
                      color: 'textPrimary',
                      gutterBottom: true,
                      noWrap: true
                    }}
                  />
                </ListItem>
                <SumsubWebSdk
                  accessToken={sumSubToken.token}
                  expirationHandler={() => Promise.resolve(sumSubToken.token)}
                  options={{ addViewportTag: false, adaptIframeHeight: true }}
                  // config={{
                  //   lang: "zh-tw",
                  //   email: applicantEmail,
                  //   phone: applicantPhone,
                  //   i18n: {
                  //     document: {
                  //       subTitles: {
                  //         IDENTITY: "Upload a document that proves your identity"
                  //       }
                  //     }
                  //   },
                  //   onMessage: (type, payload) => {
                  //     console.log("WebSDK onMessage", type, payload);
                  //   },
                  //   uiConf: {
                  //     customCssStr:
                  //       ":root {\n  --black: #000000;\n   --grey: #F5F5F5;\n  --grey-darker: #B2B2B2;\n  --border-color: #DBDBDB;\n}\n\np {\n  color: var(--black);\n  font-size: 16px;\n  line-height: 24px;\n}\n\nsection {\n  margin: 40px auto;\n}\n\ninput {\n  color: var(--black);\n  font-weight: 600;\n  outline: none;\n}\n\nsection.content {\n  background-color: var(--grey);\n  color: var(--black);\n  padding: 40px 40px 16px;\n  box-shadow: none;\n  border-radius: 6px;\n}\n\nbutton.submit,\nbutton.back {\n  text-transform: capitalize;\n  border-radius: 6px;\n  height: 48px;\n  padding: 0 30px;\n  font-size: 16px;\n  background-image: none !important;\n  transform: none !important;\n  box-shadow: none !important;\n  transition: all 0.2s linear;\n}\n\nbutton.submit {\n  min-width: 132px;\n  background: none;\n  background-color: var(--black);\n}\n\n.round-icon {\n  background-color: var(--black) !important;\n  background-image: none !important;\n}"
                  //   },
                  //   onError: (error) => {
                  //     console.error("WebSDK onError", error);
                  //   }
                  // }}
                  onMessage={(type, payload) => {
                    onKYCMessageHandler(type);
                    console.log('onMessagePayload: ', payload);
                  }}
                  onError={(data) => onKYCErrorHandler(data)}
                />
              </>
            ) : null}
          </List>
        </Card>
      </Grid>
      <ChangePassword />
    </Grid>
  );
};
