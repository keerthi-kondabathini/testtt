import React, { useEffect } from 'react';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { Grid } from '@mui/material';
import PageHeader from './PageHeader';
import { useDispatch } from 'react-redux';
import {
  getDepartmentAsync,
  resetDepartmentState
} from 'src/slices/departmentSlice';
import DepartmentTable from './DepartMentTable';
import { getModulesAsync } from 'src/slices/moduleSlice';

const DepartmentManage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      getDepartmentAsync({ endPoint: 'departments', populate: 'modules' })
    );
    dispatch(getModulesAsync({ endPoint: 'modules' }));
    return () => dispatch(resetDepartmentState()); // Reset the slice state when the component unmounts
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
          <DepartmentTable />
        </Grid>
      </Grid>
    </>
  );
};

export default DepartmentManage;
