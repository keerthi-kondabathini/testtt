import React, { useEffect } from 'react';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { Grid } from '@mui/material';
import PageHeader from './PageHeader';
import { useDispatch } from 'react-redux';
import { getAllDocNumConfig } from 'src/slices/docNumConfigSlice';
import DocNumConfigTable from './DocNumConfigTable';
const UserManagement = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(
      getAllDocNumConfig({
        endPoint: 'document_number_cofig',
        query: { isDefault: true }
      })
    );
  }, [dispatch]);
  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>

      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="stretch"
        spacing={3}
      >
        <Grid item xs={12}>
          <DocNumConfigTable />
        </Grid>
      </Grid>
    </>
  );
};

export default UserManagement;
