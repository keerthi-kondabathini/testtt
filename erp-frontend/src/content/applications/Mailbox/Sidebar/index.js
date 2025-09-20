import { useEffect } from 'react';

import PropTypes from 'prop-types';
import {
  Box,
  List,
  Button,
  alpha,
  styled,
  useTheme,
  Drawer,
  Dialog
} from '@mui/material';
import { useSelector, useDispatch } from 'src/store';
import { closeSidebar } from 'src/slices/mailbox';
import SidebarItem from './SidebarItem';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import Scrollbar from 'src/components/Scrollbar';
import { Formik } from 'formik';

import { useState, useRef } from 'react';

import {
  Checkbox,
  IconButton,
  Tooltip,
  Typography,
  TextField,
  ListItemText,
  ListItem,
  InputAdornment,
  Menu,
  ListItemButton,
  ListItemIcon,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid
} from '@mui/material';
import Divider from '@mui/material/Divider';
import InboxIcon from '@mui/icons-material/Inbox';
import DraftsIcon from '@mui/icons-material/Drafts';

import SearchTwoToneIcon from '@mui/icons-material/SearchTwoTone';
import ArchiveTwoToneIcon from '@mui/icons-material/ArchiveTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import MarkEmailReadTwoToneIcon from '@mui/icons-material/MarkEmailReadTwoTone';
import MoreVertTwoToneIcon from '@mui/icons-material/MoreVertTwoTone';
import ChevronRightTwoToneIcon from '@mui/icons-material/ChevronRightTwoTone';
import ChevronLeftTwoToneIcon from '@mui/icons-material/ChevronLeftTwoTone';
import { emailRequestApi } from 'src/mocks/email';

import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';

import {
  selectedClientData,
  clientEmailAsync,
  selectedClient,
  setClientEmail,
  clientEmailSelectedData,
  emailleadData,
  setEmailLeads
} from 'src/slices/emailSlice';

const DrawerWrapper = styled(Drawer)(
  ({ theme }) => `
    width: 280px;
    flex-shrink: 0;
    z-index: 3;
    position: relative;

    & > .MuiPaper-root {
        width: 280px;
        height: calc(100% - ${theme.header.height});
        position: fixed;
        top: ${theme.header.height};
        left: ${theme.sidebar.width};
        z-index: 3;
        background: ${alpha(theme.colors.alpha.white[100], 0.1)};
    }
`
);

const DrawerWrapperMobile = styled(Drawer)(
  () => `
    width: 280px;
    flex-shrink: 0;

  & > .MuiPaper-root {
        width: 280px;
        z-index: 3;
  }
`
);

const ListItemWrapper = styled(SidebarItem)(
  ({ theme }) => `

    padding: ${theme.spacing(1)};

    .MuiTypography-root {
      font-size: ${theme.typography.pxToRem(13)};
      color: ${theme.colors.alpha.black[100]};
    }

    .MuiListItemIcon-root {
      color: ${theme.colors.primary.main};
      min-width: 34px;
    }

    .MuiTouchRipple-root {
      display: none;
    }

    &.Mui-selected {
      background-color: ${theme.colors.alpha.white[100]} !important;
    }

    &:hover {
      background-color: ${theme.colors.alpha.white[70]};
    }
`
);

const SearchInputWrapper = styled(TextField)(
  ({ theme }) => `
      .MuiInputBase-input {
          font-size: ${theme.typography.pxToRem(17)};
      }
`
);
const EmailLeadComponent = ({ handleDialog }) => {
  const [emailLeadNames, setEmailleadNames] = useState('');
  const dispatch = useDispatch();
  const selectedemailsLeadNames = useSelector(emailleadData);
  // console.log(selectedemailsLeadNames);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (emailLeadNames) {
      dispatch(setEmailLeads(emailLeadNames));
    }
    handleDialog();
  };
  return (
    <>
      <DialogTitle
        sx={{
          p: 2
        }}
      >
        <Typography variant="h4" gutterBottom>
          'Add Email Leads'
        </Typography>
      </DialogTitle>

      <>
        <form onSubmit={handleSubmit}>
          <DialogContent
            dividers
            sx={{
              p: 3
            }}
          >
            <Grid container spacing={3}>
              <Grid item xs={12} lg={12}>
                <TextField
                  type="string"
                  fullWidth
                  label="Email leads Names"
                  name="email_lead_names"
                  value={emailLeadNames}
                  onChange={(e) => setEmailleadNames(e.target.value)}
                  variant="outlined"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions
            sx={{
              p: 2
            }}
          >
            <Button color="secondary" onClick={handleDialog}>
              Cancel
            </Button>
            <Button type="submit" variant="contained">
              {'Add'}
            </Button>
          </DialogActions>
        </form>
      </>
    </>
  );
};

const MailboxSidebar = () => {
  const { tags, sidebarOpen } = useSelector((state) => state.mailbox);
  const [showDialog, setShowDialog] = useState(false);
  const handleDialog = () => {
    setShowDialog(!showDialog);
  };

  const clientDataselected = useSelector(selectedClientData);

  const { t } = useTranslation();
  const dispatch = useDispatch();
  const location = useLocation();
  const theme = useTheme();

  useEffect(() => {
    if (sidebarOpen) {
      dispatch(closeSidebar());
    }
  }, [location.pathname]);

  const closeSidebarClick = () => {
    dispatch(closeSidebar());
  };
  const handleSelectClient = (data) => {
    dispatch(setClientEmail(data));
  };

  const [selectedIndex, setSelectedIndex] = useState(
    clientDataselected?.length > 0 ? clientDataselected[0]?.id : null
  );

  const handleListItemClick = (event, index) => {
    setSelectedIndex(index);
  };
  useEffect(() => {
    if (selectedIndex !== null) {
      dispatch(setClientEmail(clientDataselected[selectedIndex]));
    }
  }, [selectedIndex, clientDataselected, dispatch]);

  const handleEmailLead = () => {};

  //   <Box
  //   px={3}
  //   sx={{
  //     pt: { lg: 3 }
  //   }}
  //   pb={1}
  // >
  // <SearchInputWrapper
  //   autoFocus
  //   InputProps={{
  //     startAdornment: (
  //       <InputAdornment position="start">
  //         <SearchTwoToneIcon />
  //       </InputAdornment>
  //     )
  //   }}
  //   placeholder={t('Search messages...')}
  //   fullWidth
  // />
  // </Box>
  const selectedemailsLeadNames = useSelector(emailleadData);
  // console.log(selectedemailsLeadNames);

  const sidebarContent = (
    <Box p={3}>
      <SearchInputWrapper
        autoFocus
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchTwoToneIcon />
            </InputAdornment>
          )
        }}
        placeholder={t('Search Clients...')}
        fullWidth
      />

      <List
        component="nav"
        aria-label="main mailbox folders"
        sx={{
          mt: 3,
          p: 0
        }}
      >
        {clientDataselected?.length > 0 &&
          clientDataselected.map((data, key) => (
            <>
              <ListItemButton
                selected={selectedIndex === key}
                onClick={(event) => {
                  handleListItemClick(event, key);
                }}
                key={data.id}
                sx={{
                  m: 2
                }}
              >
                <ListItemAvatar>
                  <Avatar
                    alt={t(data.name)}
                    src="/static/images/avatar/1.jpg"
                  />
                </ListItemAvatar>
                <ListItemText primary={t(data.name)} />
              </ListItemButton>
            </>
          ))}
      </List>

      <Button variant="contained" onClick={handleDialog}>
        Add Email Leads
      </Button>

      <Dialog
        fullWidth
        maxWidth="sm"
        open={showDialog}
        onClose={handleDialog}
        sx={{ zIndex: '1000' }}
      >
        <EmailLeadComponent handleDialog={handleDialog} />
      </Dialog>

      {/* {clientDataselected?.length > 0 &&
        clientDataselected.map((data, key) => (
          <List
            sx={{
              mt: 3,
              p: 0
            }}
            key={data.id}
          >
            <ListItem
              alignItems="flex-start"
              onClick={() => handleSelectClient(data)}
            >
              <ListItemAvatar>
                <Avatar alt={t(data.name)} src="/static/images/avatar/1.jpg" />
              </ListItemAvatar>
              <ListItemText primary={t(data.name)} />
            </ListItem>
            <Divider variant="inset" component="li" />
          </List>
        ))} */}
    </Box>
  );

  return (
    <>
      <DrawerWrapperMobile
        sx={{
          display: { lg: 'none', xs: 'inline-block' }
        }}
        variant="temporary"
        anchor={theme.direction === 'rtl' ? 'right' : 'left'}
        onClose={closeSidebarClick}
        open={sidebarOpen}
      >
        <Scrollbar>{sidebarContent}</Scrollbar>
      </DrawerWrapperMobile>
      <DrawerWrapper
        sx={{
          display: { xs: 'none', lg: 'block' }
        }}
        variant="permanent"
        anchor={theme.direction === 'rtl' ? 'right' : 'left'}
        open
      >
        <Scrollbar>{sidebarContent}</Scrollbar>
      </DrawerWrapper>
    </>
  );
};

MailboxSidebar.propTypes = {
  // eslint-disable-next-line react/no-unused-prop-types
  containerRef: PropTypes.any.isRequired
};

export default MailboxSidebar;
