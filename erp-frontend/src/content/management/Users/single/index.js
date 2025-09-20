import { Box, Grid, Tab, Tabs, styled } from '@mui/material';
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { selectLoggedUserData } from 'src/slices/authSlice';
import ExpensesTab from './ExpensesTab';
import LeaveTab from './LeaveTab';
import NotificationsTab from './notifications/NotificationsTab';
import ProfileCover from './ProfileCover';
import ProfileTab from './profile/ProfileTab';
import RolesPermissionTab from './RolesPermissionTab';
import SecurityTab from './SecurityTab';

const TabsWrapper = styled(Tabs)(
  () => `
    .MuiTabs-scrollableX {
      overflow-x: auto !important;

      .MuiTabs-indicator {
        box-shadow: none;
      }
    }
`
);

function ManagementUsersView() {
  const { t } = useTranslation();
  const [currentTab, setCurrentTab] = useState('profile');
  const loginUserData = useSelector(selectLoggedUserData);

  const tabs = [
    { value: 'profile', label: t('Profile') },
    { value: 'notifications', label: t('Notifications') },
    { value: 'security', label: t('Passwords & Security') },
    { value: 'leaves', label: t('Leaves') },
    { value: 'expenses', label: t('Expenses') },
    { value: 'roles_permissions', label: t('Roles & Permissions') }
  ];

  const handleTabsChange = (_event, value) => {
    setCurrentTab(value);
  };

  return (
    <>
      <Helmet>
        <title>{loginUserData?.name} - Profile Details</title>
      </Helmet>
      <Box sx={{ my: 3 }}>
        <Grid
          sx={{ px: 4 }}
          container
          direction="row"
          justifyContent="center"
          alignItems="stretch"
          spacing={4}
        >
          <Grid item xs={12} md={12}>
            <ProfileCover user={loginUserData} />
          </Grid>
          {/* <Grid item xs={12} md={4}>
            <RecentActivity />
          </Grid> */}
          {/* <Grid item xs={12} md={8}>
            <Feed />
          </Grid> */}
          {/* <Grid item xs={12} md={4}>
            <PopularTags />
          </Grid> */}
          {/* <Grid item xs={12} md={7}>
            <MyCards />
          </Grid> */}
          {/* <Grid item xs={12} md={5}>
            <Addresses />
          </Grid> */}
          <Grid item xs={12}>
            <TabsWrapper
              onChange={handleTabsChange}
              value={currentTab}
              variant="scrollable"
              scrollButtons="auto"
              textColor="primary"
              indicatorColor="primary"
            >
              {tabs.map((tab) => (
                <Tab key={tab.value} label={tab.label} value={tab.value} />
              ))}
            </TabsWrapper>
          </Grid>
          <Grid item xs={12}>
            {currentTab === 'profile' && <ProfileTab user={loginUserData} />}
            {currentTab === 'notifications' && <NotificationsTab user={loginUserData} />}
            {currentTab === 'security' && <SecurityTab />}
            {currentTab === 'leaves' && <LeaveTab />}
            {currentTab === 'expenses' && <ExpensesTab />}
            {currentTab === 'roles_permissions' && <RolesPermissionTab />}
          </Grid>
        </Grid>
      </Box>
      {/* <Footer /> */}
    </>
  );
}

export default ManagementUsersView;
