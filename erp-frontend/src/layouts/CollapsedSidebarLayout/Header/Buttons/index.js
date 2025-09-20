import HeaderNotifications from './Notifications';
import CustomThemeSettings from './CustomThemeSettings';
import { Link } from 'react-router-dom';
import { Box, IconButton, Tooltip, styled } from '@mui/material';
import AccountTreeTwoToneIcon from '@mui/icons-material/AccountTreeTwoTone';
const IconButtonWrapper = styled(IconButton)(
  ({ theme }) => `
        width: ${theme.spacing(6)};
        height: ${theme.spacing(6)};
`
);
function HeaderButtons() {
  return (
    <Box sx={{ display: { xs: 'none', sm: 'initial' } }}>
      <Tooltip arrow title={'Projects'}>
        <IconButtonWrapper component={Link} to="/projects" color="primary">
          <AccountTreeTwoToneIcon />
        </IconButtonWrapper>
      </Tooltip>
      <HeaderNotifications />
      <CustomThemeSettings />
    </Box>
  );
}

export default HeaderButtons;
