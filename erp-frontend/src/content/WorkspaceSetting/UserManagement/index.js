import React, { useEffect, useState } from 'react';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { Grid } from '@mui/material';
import PageHeader from './PageHeader';
import { useDispatch } from 'react-redux';
import UserManageTable from './UserManageTable';
import { getDepartmentAsync } from 'src/slices/departmentSlice';
import { getEmployeeAsync } from 'src/slices/employeeSlice';
import { getRolesAsync } from 'src/slices/rolesSlice';
const UserManagement = () => {
  const dispatch = useDispatch();
  const handleFetchEmployee = (query = null) => {
    dispatch(
      getEmployeeAsync({
        endPoint: 'employee',
        populate: 'user permissions.department permissions.role',
        select: ['permissions', 'user', 'designation', 'is_workspace_admin'],
        query
      })
    );
  };
  useEffect(() => {
    dispatch(
      getDepartmentAsync({
        endPoint: 'departments',
        select: ['name', 'color_code']
      })
    );
    handleFetchEmployee();
    dispatch(
      getRolesAsync({
        endPoint: 'role',
        query: { erp_role: true },
        select: ['name', 'erp_role', 'department_role', 'icon']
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
          <UserManageTable handleFetchEmployee={handleFetchEmployee} />
        </Grid>
      </Grid>
    </>
  );
};

export default UserManagement;
