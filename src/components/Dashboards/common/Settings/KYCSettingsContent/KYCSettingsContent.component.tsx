import { useEffect, useState } from 'react';
import router from 'next/router';

// Components //
import Text from '@/components/ThemeComponents/Text';
import SumsubWebSdk from '@sumsub/websdk-react';
import { SnsError } from '@sumsub/websdk/types/types';

// Hooks //
import { useKycStateUpdate, useSumSub } from '../hooks';
import { updateKYCState } from '@/slices/kycVerified.slice';
import { useDispatch, useSelector } from '@/store';
import { useSnackbar } from 'notistack';

// Constants //
import {
  BUSINESS_KYC_BUTTON,
  KYC_ACTIVATED_LABEL,
  KYC_BUSINESS_FILE_LINK,
  KYC_BUSINESS_TEXT1,
  KYC_BUSINESS_TEXT2,
  KYC_BUSINESS_TEXT3,
  KYC_PENDING_LABEL,
  KYC_ROLE_DROPDOWN,
  KYC_SETTINGS_HEADER,
  KYC_VERIFY_LABEL
} from '../Settings.constants';
import { UserDashboardRoute } from '@/common/routes';

// Assets //
import VerifiedUserIcon from '@mui/icons-material/VerifiedUserTwoTone';
import DocumentIcon from '@mui/icons-material/FileOpen';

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
  Slide,
  FormControl,
  InputLabel,
  Select,
  Button,
  Box
} from '@mui/material';

export const KYCSettingsContent = () => {
  const [getSumSubAccessToken, { data: sumSubToken }] = useSumSub();
  const [updateKYCStatus] = useKycStateUpdate();

  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();

  const currentUserRole = useSelector((state) => state.userInfo.role);
  const kycStatus = useSelector((state) => state.kycVerified.kycStatus);

  const [selectedKYCRole, setSelectedKYCRole] = useState('');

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

  const handleKYCRoleChange = (e) => {
    setSelectedKYCRole(e.target.value);
  };

  const onBusinessFileClick = () => {
    window.open(KYC_BUSINESS_FILE_LINK, '_blank', 'noopener,noreferrer');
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

            {kycStatus === 'EmailConfirmed' ? (
              <ListItem
                sx={{
                  py: 2
                }}
              >
                <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                  <InputLabel htmlFor="choose_kyc_role">
                    {KYC_ROLE_DROPDOWN}
                  </InputLabel>
                  <Select
                    native
                    label={KYC_ROLE_DROPDOWN}
                    inputProps={{
                      name: 'choose_kyc_role'
                    }}
                    onChange={handleKYCRoleChange}
                  >
                    <option value={''} key={'0'}>
                      {''}
                    </option>
                    <option value={'User'} key={'1'}>
                      {'User'}
                    </option>
                    <option value={'Business'} key={'2'}>
                      {'Business'}
                    </option>
                  </Select>
                </FormControl>
              </ListItem>
            ) : null}

            {/* KYC Business Section */}
            {kycStatus === 'EmailConfirmed' &&
            selectedKYCRole === 'Business' ? (
              <ListItem
                sx={{
                  py: 2,
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <ListItemText
                  primary={
                    <Box>
                      <Text color="black">
                        {KYC_BUSINESS_TEXT1}
                        <Text color="success" style={{ fontWeight: 600 }}>
                          {KYC_BUSINESS_TEXT2}
                        </Text>
                      </Text>
                      <Text color="black">{KYC_BUSINESS_TEXT3}</Text>
                    </Box>
                  }
                  primaryTypographyProps={{
                    variant: 'subtitle2',
                    fontWeight: 'regular',
                    color: 'textPrimary',
                    gutterBottom: true,
                    noWrap: false
                  }}
                />
                <Button
                  onClick={onBusinessFileClick}
                  startIcon={<DocumentIcon />}
                  color="success"
                  size="medium"
                  variant="outlined"
                  sx={{
                    px: 2,
                    py: '12px',
                    mt: 3,
                    mb: 2
                  }}
                >
                  {BUSINESS_KYC_BUTTON}
                </Button>
              </ListItem>
            ) : kycStatus === 'KycConfirmed' ? (
              /*  KYC Confirmed section */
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
            ) : (sumSubToken &&
                kycStatus === 'EmailConfirmed' &&
                selectedKYCRole === 'User') ||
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
