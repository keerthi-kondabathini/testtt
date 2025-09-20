import { useDndMonitor } from '@dnd-kit/core';
import { useTheme } from '@emotion/react';
import LoadingButton from '@mui/lab/LoadingButton';
import { Avatar, Box, Stack, Typography } from '@mui/material';
import moment from 'moment';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { selectLoggedUserData } from 'src/slices/authSlice';
import AddWidgetDrawer from './AddWidgetDrawer';

function PageHeader() {
  const { t } = useTranslation();
  const theme = useTheme();
  const loggedUserData = useSelector(selectLoggedUserData);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };
  console.log(loggedUserData, "loggedUserData");
  const { name, username, avatar } = loggedUserData;


  // Monitor drag start and close drawer after delay
  useDndMonitor({
    onDragStart() {
      if (drawerOpen) {
        // Close the drawer after 500ms delay
        setTimeout(() => {
          toggleDrawer();
        }, 500); // Adjust delay time as needed
      }
    }
  });

  return (
    <>
      <Box
        display="flex"
        alignItems={{ xs: 'stretch', md: 'center' }}
        flexDirection={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
      >
        <Stack direction={'row'} alignItems={'center'}>
          <Avatar
            sx={{
              mr: 2,
              width: theme.spacing(8),
              height: theme.spacing(8)
            }}
            variant="rounded"
            alt={name || username}
            src={avatar}
          />
          <Box>
            <Typography variant="h3" component="h3" gutterBottom>
              {t('Welcome')}, {name || username}!
            </Typography>
            <Typography variant="subtitle2">
              {t('These are your analytics stats for today')},{' '}
              <b>{moment().format('MMMM DD YYYY')}</b>
            </Typography>
          </Box>
        </Stack>
        <Box mt={{ xs: 3, md: 0 }}>
          <LoadingButton
            sx={{
              mt: { xs: 2, md: 0 }
            }}

            onClick={toggleDrawer}
            //   loading={pending}
            variant="contained"
            color="primary"
          >
            {t('Add Widget')}
          </LoadingButton>
        </Box>
      </Box>
      <AddWidgetDrawer toggleDrawer={toggleDrawer} drawerOpen={drawerOpen} />
    </>
  );
}

export default PageHeader;
