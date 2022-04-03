import { useEffect, useState } from 'react';

// Components //
import Text from '@/components/ThemeComponents/Text';

// Hooks //
import { use2FV, useQRCode } from '../hooks';
import { useDispatch, useSelector } from '@/store';
import { saveQRImage, updateQRCodeState } from '@/slices/showQRCode.slice';

// Constants //
import {
  GOOGLE_AUTH_LINK,
  MAIN_TITLE,
  SUBTITLE1,
  SUBTITLE2,
  SUBTITLE3,
  TWO_FACTOR_SETTINGS_HEADER,
  TWO_FACTOR_VERIFICATION_LABEL,
  TWO_FA_DISABLE_LABEL,
  TWO_FA_ENABLE_LABEL
} from '../Settings.constants';

// Assets //
import LockTwoToneIcon from '@mui/icons-material/LockTwoTone';

// Styles //
import SettingsContentStyles from '../SettingsContent.styles';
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
  Link
} from '@mui/material';
import TwoFactorVerificationStyles, {
  FormWrapperStyleOverride,
  MainTitleStyleOverride,
  QRCodeStyleOverride,
  SubtitleStyleOverride
} from './2FASettingsContent.style';

export const TwoFactorSettingsContent = () => {
  const [updateTwoFV] = use2FV();
  const [getQRCode, { data: qrCodeData }] = useQRCode();

  const dispatch = useDispatch();
  const current2FValue = useSelector((state) => state.twoFactorAuth.is2FV);
  const showQrCode = useSelector((state) => state.showQRCode.showQrCode);
  const qrImage = useSelector((state) => state.showQRCode.qrImage);

  const [checked, setChecked] = useState(false);
  const [qrCodeBase64, setQrCodeBase64] = useState('');

  const handleToggle = () => () => {
    if (!checked) {
      setChecked(true);
      updateTwoFV(true);
      dispatch(updateQRCodeState({ showQrCode: true }));
    } else {
      setChecked(false);
      updateTwoFV(false);
      dispatch(updateQRCodeState({ showQrCode: false }));
    }
  };

  useEffect(() => {
    if (current2FValue) {
      setChecked(true);

      setTimeout(() => {
        getQRCode();
      }, 200);
    } else {
      setChecked(false);
    }
  }, [current2FValue]);

  useEffect(() => {
    if (qrCodeData) {
      if (qrCodeData.qrImage) {
        setQrCodeBase64(qrCodeData.qrImage);
        dispatch(saveQRImage({ qrImage: qrCodeData.qrImage }));
      }
    }
  }, [qrCodeData]);

  return (
    /* 2FV section */
    <Grid
      sx={{ px: 4, py: 4 }}
      container
      direction="row"
      justifyContent="center"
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
                {current2FValue ? (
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

        {/* Show QR code */}
        {showQrCode ? (
          <TwoFactorVerificationStyles.FormWrapper
            sx={FormWrapperStyleOverride}
          >
            <TwoFactorVerificationStyles.MainTitleWrapper
              textAlign={'center'}
              justifyContent={'center'}
              alignItems={'center'}
              display={'flex'}
              flexDirection={'column'}
            >
              <TwoFactorVerificationStyles.MainTitle
                variant="h2"
                sx={MainTitleStyleOverride}
              >
                {MAIN_TITLE}
              </TwoFactorVerificationStyles.MainTitle>
              <TwoFactorVerificationStyles.Subtitle
                variant="h4"
                color="text.secondary"
                fontWeight="normal"
                sx={SubtitleStyleOverride}
              >
                {SUBTITLE1}

                <Link target={'_blank'} href={GOOGLE_AUTH_LINK}>
                  {SUBTITLE2}
                </Link>

                {SUBTITLE3}
              </TwoFactorVerificationStyles.Subtitle>
              <TwoFactorVerificationStyles.QRCode
                sx={QRCodeStyleOverride}
                src={qrCodeBase64 ? qrCodeBase64 : qrImage}
              />
            </TwoFactorVerificationStyles.MainTitleWrapper>
          </TwoFactorVerificationStyles.FormWrapper>
        ) : null}
      </Grid>
    </Grid>
  );
};
