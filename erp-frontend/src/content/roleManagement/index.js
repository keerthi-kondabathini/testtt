// import Footer from "src/components/Footer";

import { Grid } from '@mui/material';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchRoleAsync } from 'src/slices/roleManagementSlice';
import PageHeader from './PageHeader';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import UserRolesManagement from './UserRolesManagement';
import RoleManagementTable from './RoleManagementTable';

function RoleManagement() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchRoleAsync());
  }, []);
  return (
    <>
      {/* <Head>
        <title>Role Management</title>
      </Head> */}
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>
      

      <Grid
        sx={{ px: 4, pb: 5 }}
        container
        direction="row"
        justifyContent="center"
        alignItems="stretch"
        spacing={3}
      >
        <Grid item xs={12}>
          <UserRolesManagement />
        </Grid>
        <Grid item xs={12}>
          <RoleManagementTable />
        </Grid>
      </Grid>
      {/* <Footer /> */}
    </>
  );
}

// RoleAccess.getLayout = (page) => (
//   <Authenticated>
//     <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
//   </Authenticated>
// );

export default RoleManagement;
