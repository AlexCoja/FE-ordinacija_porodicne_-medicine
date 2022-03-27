import { useEffect, useState } from 'react';
import router from 'next/router';

// Components //
import Text from '@/components/ThemeComponents/Text';
import SumsubWebSdk from '@sumsub/websdk-react';
import { ChangePassword } from '../ChangePassword';

// Hooks //
import { use2FV, useKycStateUpdate, useSumSub } from './hooks';
import { updateKYCState } from '@/slices/kycVerified.slice';
import { useDispatch, useSelector } from '@/store';
import { useSnackbar } from 'notistack';
import { UserDashboardRoute } from '@/common/routes';

// Constants //
import {
  CHANGE_PASSWORD_HEADER,
  KYC_ACTIVATED_LABEL,
  KYC_PENDING_LABEL,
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
  const [getSumSubAccessToken, { data: sumSubToken }] = useSumSub();
  const [updateTwoFV] = use2FV();
  const [updateKYCStatus] = useKycStateUpdate();

  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();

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
    if (type === 'idCheck.onApplicantSubmitted') {
      /* send update info to BE */
      updateKYCStatus();

      /* set KYC state in global management to use info across app */
      dispatch(updateKYCState('KycPending'));

      /* set sessionStorage for hard reload of page to pull correct data always */
      sessionStorage.setItem('currentState', 'KycPending');

      /* Back to dashboard */
      router.push(UserDashboardRoute);
    }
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

  useEffect(() => {
    if (currentUserRole === 'User') {
      getSumSubAccessToken();
    }
  }, []);

  useEffect(() => {
    console.log(
      '🚀 ~ file: SettingsContent.component.tsx ~ line 108 ~ useEffect ~ current2FValue',
      current2FValue
    );
    if (current2FValue) {
      setChecked(true);
    } else {
      setChecked(false);
    }
  }, [current2FValue]);

  return (
    /* 2FV section */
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

        {/* KYC Authorisation */}
        {currentUserRole === 'User' ? (
          <Card sx={{ mt: 5 }}>
            <CardHeader title={KYC_SETTINGS_HEADER} />
            <Divider />

            {/* KYC Confirmed section */}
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
            ) : kycStatus === 'KycPending' ? (
              /* KYC Pending section */
              <ListItem
                sx={{
                  py: 2
                }}
              >
                <ListItemAvatar>
                  <SettingsContentStyles.AvatarWrapperPending>
                    <VerifiedUserIcon />
                  </SettingsContentStyles.AvatarWrapperPending>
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
                  secondary={<Text color="info">{KYC_PENDING_LABEL}</Text>}
                  secondaryTypographyProps={{
                    variant: 'body2',
                    noWrap: true
                  }}
                />
              </ListItem>
            ) : sumSubToken && kycStatus === 'EmailConfirmed' ? (
              /* Initial section with sumSub integration */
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
                  onMessage={(type) => {
                    onKYCMessageHandler(type);
                  }}
                  onError={(data) => onKYCErrorHandler(data)}
                />
              </>
            ) : null}
          </Card>
        ) : null}

        {/*  Change password section */}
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
