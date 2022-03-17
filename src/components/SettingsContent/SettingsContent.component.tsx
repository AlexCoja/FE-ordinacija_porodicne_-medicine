import { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Assets //
import LockTwoToneIcon from '@mui/icons-material/LockTwoTone';
import { VerifiedUserTwoTone } from '@mui/icons-material';

import Text from '@/components/ThemeComponents/Text';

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
  const { t }: { t: any } = useTranslation();

  const [checked, setChecked] = useState(['phone_verification']);

  const handleToggle = (value: string) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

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
                <SettingsContentStyles.AvatarWrapperError>
                  <LockTwoToneIcon />
                </SettingsContentStyles.AvatarWrapperError>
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
                secondary={<Text color="error">{t('Disabled')}</Text>}
                secondaryTypographyProps={{ variant: 'body2', noWrap: true }}
              />
              <Switch
                edge="end"
                color="primary"
                onChange={handleToggle('2fa')}
                checked={checked.indexOf('2fa') !== -1}
              />
            </ListItem>
            <Divider />
            <ListItem
              sx={{
                py: 2
              }}
            >
              <ListItemAvatar>
                <SettingsContentStyles.AvatarWrapperSuccess>
                  <VerifiedUserTwoTone />
                </SettingsContentStyles.AvatarWrapperSuccess>
              </ListItemAvatar>
              <ListItemText
                primary={<Text color="black">{t('KYC Authorization')}</Text>}
                primaryTypographyProps={{
                  variant: 'body1',
                  fontWeight: 'bold',
                  color: 'textPrimary',
                  gutterBottom: true,
                  noWrap: true
                }}
                secondary={<Text color="success">{t('Active')}</Text>}
                secondaryTypographyProps={{ variant: 'body2', noWrap: true }}
              />
            </ListItem>
          </List>
        </Card>
      </Grid>
    </Grid>
  );
};
