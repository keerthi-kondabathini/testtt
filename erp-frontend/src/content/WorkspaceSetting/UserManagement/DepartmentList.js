import {
  Checkbox,
  Stack,
  Typography,
  useTheme,
  IconButton,
  TextField,
  Divider,
  Box
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import useSearch from 'src/hooks/useSearch';
import { useState } from 'react';
import CustomPopover from 'src/components/CustomPopover';
import { useDispatch } from 'react-redux';
import { updateEmployeeAsync } from 'src/slices/employeeSlice';
import { useSelector } from 'react-redux';
import { selectDepartmentData } from 'src/slices/departmentSlice';
import { selectRolesData } from 'src/slices/rolesSlice';
import ConfirmationModal from 'src/components/ConfirmationModal';

const DepartmentList = ({ employee }) => {
  const { permissions } = employee;
  const { departments } = useSelector(selectDepartmentData);
  const theme = useTheme();
  const dispatch = useDispatch();
  const { roles } = useSelector(selectRolesData);
  const [anchorEl, setAnchorEl] = useState(null);
  const [confirmationModal, setConfirmationModal] = useState(false);
  const [dataToRemove, setDataToRemove] = useState(null);

  const { searchTerm, handleSearchChange, filteredItems } =
    useSearch(departments);

  const handlePopoverOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const handleCheckboxChange = (department) => {
    // Find the index of the permission that needs to be updated
    const permissionIdx = employee.permissions.findIndex(
      (permission) => permission.department.id === department.id
    );

    // Create a new permissions array with only department IDs and role IDs
    let updatedPermissions = employee.permissions.map((permission) => ({
      department: permission.department.id,
      role: permission.role.id
    }));

    let newPermissionsForUpdateData = [...employee.permissions];

    if (permissionIdx !== -1) {
      // If the permission exists, remove it using splice
      // Set department to remove and show confirmation modal
      updatedPermissions.splice(permissionIdx, 1);
      newPermissionsForUpdateData.splice(permissionIdx, 1);
      setDataToRemove({
        name: department.name,
        updatedPermissions,
        newPermissionsForUpdateData
      });
      setConfirmationModal(true);
      return;
    } else {
      const role = roles.find((role) => role.name === 'View');
      // If the permission doesn't exist, add it to the arrays
      updatedPermissions.push({
        department: department.id,
        role: role.id // Or assign a default role if necessary
      });
      newPermissionsForUpdateData.push({
        department: department,
        role: role
      });
    }

    // Create a copy of the employee data with updated permissions for local state
    let localUpdate = {
      ...employee,
      permissions: newPermissionsForUpdateData
    };

    // Dispatch action to update employee's permissions
    dispatch(
      updateEmployeeAsync({
        endPoint: 'employee',
        data: { permissions: updatedPermissions },
        id: employee.id,
        localUpdate
      })
    );
  };
  const handleDelete = () => {
    let localUpdate = {
      ...employee,
      permissions: dataToRemove.newPermissionsForUpdateData
    };

    dispatch(
      updateEmployeeAsync({
        endPoint: 'employee',
        data: { permissions: dataToRemove.updatedPermissions },
        id: employee.id,
        localUpdate
      })
    );

    // Close the modal
    setConfirmationModal(false);
  };
  const onClose = () => {
    setConfirmationModal(false);
    setDataToRemove(null);
  };

  return (
    <>
      <IconButton sx={{ p: 0, px: 0.5 }} onClick={handlePopoverOpen}>
        <AddIcon fontSize="small" />
      </IconButton>
      <CustomPopover
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handlePopoverClose}
      >
        <Stack
          sx={{
            maxHeight: '250px',
            overflowY: 'auto'
          }}
        >
          <Box p={1}>
            <TextField
              variant="outlined"
              label="Search"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </Box>
          <Divider />
          <Stack spacing={1} p={1}>
            {filteredItems.length > 0 &&
              filteredItems.map((department) => (
                <DepartmentItem
                  department={department}
                  permissions={permissions}
                  handleCheckboxChange={handleCheckboxChange}
                  key={department?.id}
                  theme={theme}
                />
              ))}
            {filteredItems.length === 0 && (
              <Typography variant="subtitle1" color={'error'}>
                Department not found
              </Typography>
            )}
          </Stack>
        </Stack>
      </CustomPopover>
      <ConfirmationModal
        title={`Are you sure you want to revoke access to the ${dataToRemove?.name} department?`}
        description={`Proceeding will remove the employee's access to the ${dataToRemove?.name} department. Confirm to continue.`}
        confirmBtnConfig={{
          name: 'Delete',
          variant: 'contained',
          color: 'error'
        }}
        wayOutBtnConfig={{
          name: 'Cancel',
          variant: 'outlined',
          color: 'primary'
        }}
        open={confirmationModal}
        onClose={onClose}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default DepartmentList;

function DepartmentItem({
  department,
  handleCheckboxChange,
  permissions,
  theme
}) {
  return (
    <Stack
      key={department.id}
      bgcolor={theme.palette.common.white}
      border={1}
      borderColor={
        department?.color_code?.hex
          ? department?.color_code?.hex
          : theme.palette.divider
      }
      borderRadius={0.5}
      direction="row"
      alignItems="center"
      px={1}
      py={0.8}
      spacing={0.5}
    >
      <Checkbox
        size="small"
        sx={{
          p: 0,
          color: department?.color_code?.hex || 'primary.main', // Default color
          '&.Mui-checked': {
            color: department?.color_code?.hex || 'primary.main' // Color when checked
          }
        }}
        checked={permissions?.some(
          (permission) => permission.department.id === department.id
        )}
        onChange={() => handleCheckboxChange(department)}
      />
      <Typography variant="subtitle1">{department.name}</Typography>
    </Stack>
  );
}
