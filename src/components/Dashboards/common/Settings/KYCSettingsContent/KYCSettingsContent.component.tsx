import { useEffect } from 'react';
import router from 'next/router';

// Components //
import Text from '@/components/ThemeComponents/Text';
import SumsubWebSdk from '@sumsub/websdk-react';

// Hooks //
import { useKycStateUpdate, useSumSub } from '../hooks';
import { updateKYCState } from '@/slices/kycVerified.slice';
import { useDispatch, useSelector } from '@/store';
import { useSnackbar } from 'notistack';
import { UserDashboardRoute } from '@/common/routes';

// Constants //
import {
  KYC_ACTIVATED_LABEL,
  KYC_PENDING_LABEL,
  KYC_SETTINGS_HEADER,
  KYC_VERIFY_LABEL
} from '../Settings.constants';

// Assets //
import VerifiedUserIcon from '@mui/icons-material/VerifiedUserTwoTone';
import { SnsError } from '@sumsub/websdk/types/types';

// Styles //
import SettingsContentStyles from '../SettingsContent.styles';
import {
  Card,
  CardHeader,
  ListItemText,
  ListItem,
  Divider,
  ListItemAvatar,
  Grid,
  Slide
} from '@mui/material';

export const KYCSettingsContent = () => {
  const [getSumSubAccessToken, { data: sumSubToken }] = useSumSub();
  const [updateKYCStatus] = useKycStateUpdate();

  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();

  const currentUserRole = useSelector((state) => state.userInfo.role);
  const kycStatus = useSelector((state) => state.kycVerified.kycStatus);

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

  return (
    <Grid
      sx={{ px: 4, py: 4 }}
      container
      direction="row"
      justifyContent="center"
      alignItems="stretch"
      spacing={3}
    >
      <Grid item lg={8} xs={12}>
        {/* KYC Authorisation */}
        {currentUserRole === 'User' ? (
          <Card>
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
            ) : (sumSubToken && kycStatus === 'EmailConfirmed') ||
              (sumSubToken && kycStatus === 'KycFailed') ? (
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
      </Grid>
    </Grid>
  );
};
