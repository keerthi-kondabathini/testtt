import { Box, IconButton, Tooltip, styled } from '@mui/material';
import HeaderNotifications from './Notifications';
import CustomThemeSettings from './CustomThemSettings';
import AccountTreeTwoToneIcon from '@mui/icons-material/AccountTreeTwoTone';
import { Link } from 'react-router-dom';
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
          <AccountTreeTwoToneIcon fontSize="small" />
        </IconButtonWrapper>
      </Tooltip>
      <HeaderNotifications />
      <CustomThemeSettings />
    </Box>
  );
}

export default HeaderButtons;
