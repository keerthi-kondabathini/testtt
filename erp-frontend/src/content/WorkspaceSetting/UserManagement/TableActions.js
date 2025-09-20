import React, { useState } from 'react';
import { IconButton, MenuItem, Tooltip } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import PersonIcon from '@mui/icons-material/Person';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteEmployeeAsync,
  selectEmployeeData,
  updateEmployeeAsync
} from 'src/slices/employeeSlice';
import CustomMenu from 'src/components/CustomMenu';
import { selectLoggedUserData } from 'src/slices/authSlice';
import ConfirmationModal from 'src/components/ConfirmationModal';

const Actions = ({ employee }) => {
  const dispatch = useDispatch();
  const {
    status: { deleteEmployee }
  } = useSelector(selectEmployeeData);
  const [confirmationModal, setConfirmationModal] = useState(false);
  const { is_workspace_admin } = employee;
  const {
    workspace: { owner },
    id: userId,
    employee: { _id: employeeId }
  } = useSelector(selectLoggedUserData);
  const [menuAnchor, setMenuAnchor] = useState(null);

  const handleMenu = (event) => {
    setMenuAnchor((prevVal) => (prevVal ? null : event.currentTarget));
  };

  const handleConfirmationModal = () => {
    setMenuAnchor(false);
    setConfirmationModal(!confirmationModal);
  };

  const handleMakeAdmin = async () => {
    const newAdminStatus = !is_workspace_admin;
    await dispatch(
      updateEmployeeAsync({
        endPoint: 'employee',
        data: { is_workspace_admin: newAdminStatus },
        id: employee.id,
        localUpdate: { ...employee, is_workspace_admin: newAdminStatus }
      })
    );
    handleMenu();
  };

  const handleRemoveFromWorkspace = async () => {
    await dispatch(
      deleteEmployeeAsync({
        endPoint: 'employee',
        id: employee.id
      })
    );
    handleConfirmationModal();
  };

  const isOwner = userId === owner;
  return (
    <>
      <Tooltip title="More options">
        <IconButton onClick={handleMenu}>
          <MoreVertIcon />
        </IconButton>
      </Tooltip>
      <CustomMenu anchorEl={menuAnchor} handleClose={handleMenu}>
        <MenuItem disableRipple>
          <PersonIcon />
          View Profile
        </MenuItem>
        {employee.id !== employeeId && (isOwner || employee.user.id !== owner) && (
          <MenuItem onClick={handleMakeAdmin} disableRipple>
            <AdminPanelSettingsIcon />
            {is_workspace_admin ? 'Revoke Admin Role' : 'Grant Admin Role'}
          </MenuItem>
        )}
        {employee.id !== employeeId && (isOwner || employee.user.id !== owner) && (
          <MenuItem onClick={handleConfirmationModal} disableRipple>
            <PersonRemoveIcon />
            Remove Employee
          </MenuItem>
        )}
      </CustomMenu>
      <ConfirmationModal
        open={confirmationModal}
        onClose={handleConfirmationModal}
        title="Confirm Employee Removal"
        description={
          <>
            Are you sure you want to remove{' '}
            <b>{employee?.user?.name || employee?.user?.username}</b> from the
            company? This action cannot be undone.
          </>
        }
        onConfirm={handleRemoveFromWorkspace}
        isLoading={deleteEmployee}
      />
    </>
  );
};

export default Actions;
