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
  CHANGE_PASSWORD_HEADER,
  KYC_ACTIVATED_LABEL,
  KYC_SETTINGS_HEADER,
  KYC_VERIFY_LABEL,
  TWO_FACTOR_SETTINGS_HEADER,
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
      sx={{ px: 4, py: 4 }}
      container
      direction="row"
      justifyContent="left"
      alignItems="stretch"
      spacing={3}
    >
      <Grid item lg={6} xs={12}>
        <Card>
          <CardHeader title={TWO_FACTOR_SETTINGS_HEADER} />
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
          </List>
        </Card>

        <Card sx={{ mt: 5 }}>
          <CardHeader title={KYC_SETTINGS_HEADER} />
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
                onMessage={(type, payload) => {
                  onKYCMessageHandler(type);
                  console.log('onMessagePayload: ', payload);
                }}
                onError={(data) => onKYCErrorHandler(data)}
              />
            </>
          ) : null}
        </Card>

        <Card sx={{ mt: 5 }}>
          <CardHeader title={CHANGE_PASSWORD_HEADER} />
          <Divider />
          <List>
            <ListItem
              sx={{
                py: 2
              }}
            >
              <ChangePassword />
            </ListItem>
          </List>
        </Card>
      </Grid>
    </Grid>
  );
};
