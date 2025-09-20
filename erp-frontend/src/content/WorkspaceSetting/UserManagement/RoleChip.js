import { Avatar, Radio, Stack, Typography, useTheme } from '@mui/material';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { capitalizeAndRemoveChar } from 'src/services/commonService';
import { updateEmployeeAsync } from 'src/slices/employeeSlice';
import RoleChangeModal from './RoleChangeModal';

const RoleChip = ({ role, departRole, department, employee }) => {
  const { user, id: employeeId } = employee;
  const theme = useTheme();
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState(false);
  const handleModal = () => {
    setOpenModal(!openModal);
  };

  const handleRoleSelect = () => {
    if (!departRole?.id) {
      toast.warning('Department does not have any previous roles assigned.');
    } else if (role?.id !== departRole?.id) {
      handleModal();
    }
  };

  const handleRoleConfirm = async () => {
    // Find the index of the permission that needs to be updated
    const permissionIdx = employee.permissions.findIndex(
      (permission) => permission.department.id === department.id
    );

    // If the index is found, create a new permissions array with the updated role
    if (permissionIdx !== -1) {
      // Create a copy of the permissions array
      console.log(employee.permissions, 'employee.permissions');
      console.log(permissionIdx, 'permissionIdx');
      let updatedPermissions = [...employee.permissions];
      updatedPermissions = updatedPermissions.map((permission, idx) => {
        if (idx === permissionIdx) {
          return {
            department: employee.permissions[idx].department.id,
            role: role.id
          };
        } else {
          return {
            department: employee.permissions[idx].department.id,
            role: employee.permissions[idx].role.id
          };
        }
      });
      // Update the specific permission's role
      // updatedPermissions.splice(permissionIdx, 1, {
      //   ...employee.permissions[permissionIdx],
      //   department: employee.permissions[permissionIdx].department.id,
      //   role: role.id
      // });
      console.log(updatedPermissions, 'updatedPermissions');
      // Update the employee's data locally
      let localUpdate = { ...employee }; // data for update state locally with updated data
      let permissionData = [...localUpdate.permissions];
      permissionData.splice(permissionIdx, 1, {
        ...employee.permissions[permissionIdx],
        role: role
      });
      localUpdate.permissions = permissionData;

      console.log(updatedPermissions, 'updatedPermissions');
      // Dispatch action to update employee's permissions
      await dispatch(
        updateEmployeeAsync({
          endPoint: 'employee',
          data: { permissions: updatedPermissions },
          id: employeeId,
          localUpdate
        })
      );
      handleModal();
    }
  };

  return (
    <>
      <Stack direction={'row'} flexWrap={'wrap'} gap={1} key={role.id}>
        <Stack
          bgcolor={theme.palette.common.white}
          border={1}
          borderColor={theme.palette.divider}
          borderRadius={0.5}
          direction={'row'}
          alignItems={'center'}
          width={'100%'}
          p={1}
          spacing={0.5}
          justifyContent={'space-between'}
        >
          <Stack direction={'row'} spacing={0.5}>
            <Radio
              color="primary"
              size="small"
              name="role"
              sx={{ p: 0 }}
              checked={departRole?.id === role?.id}
              onClick={handleRoleSelect}
            />
            <Typography variant="subtitle1">
              {capitalizeAndRemoveChar(role?.name)}
            </Typography>
          </Stack>
          <Avatar
            src={role?.icon}
            sx={{ width: 20, height: 20, cursor: 'pointer' }}
          />
        </Stack>
      </Stack>
      <RoleChangeModal
        departRole={departRole}
        role={role}
        user={user}
        department={department}
        openModal={openModal}
        handleModal={handleModal}
        handleRoleConfirm={handleRoleConfirm}
      />
    </>
  );
};

export default RoleChip;
