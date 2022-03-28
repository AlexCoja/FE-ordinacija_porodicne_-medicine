import { useEffect, useState } from 'react';

// Components //
import Text from '@/components/ThemeComponents/Text';
import { ChangePassword } from '../ChangePassword';

// Hooks //
import { use2FV } from './hooks';
import { useSelector } from '@/store';

// Constants //
import {
  CHANGE_PASSWORD_HEADER,
  TWO_FACTOR_SETTINGS_HEADER,
  TWO_FACTOR_VERIFICATION_LABEL,
  TWO_FA_DISABLE_LABEL,
  TWO_FA_ENABLE_LABEL
} from './SettingsContent.constants';

// Assets //
import LockTwoToneIcon from '@mui/icons-material/LockTwoTone';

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
  const [updateTwoFV] = use2FV();
  const current2FValue = useSelector((state) => state.twoFactorAuth.is2FV);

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

  useEffect(() => {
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
