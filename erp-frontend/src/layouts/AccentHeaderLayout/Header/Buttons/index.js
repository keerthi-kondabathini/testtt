import { Box } from '@mui/material';
import HeaderNotifications from './Notifications';
import LanguageSwitcher from './LanguageSwitcher';
import CustomThemeSettings from './CustomThemSettings';

function HeaderButtons() {
  return (
    <Box
      sx={{
        mr: 1
      }}
    >
      <HeaderNotifications />
      <LanguageSwitcher />
      <CustomThemeSettings/>
    </Box>
  );
}

export default HeaderButtons;
