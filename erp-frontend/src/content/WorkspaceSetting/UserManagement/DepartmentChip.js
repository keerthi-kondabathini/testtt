import React, { useState } from 'react';
import {
  Avatar,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  useTheme
} from '@mui/material';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import { useSelector } from 'react-redux';
import { selectRolesData } from 'src/slices/rolesSlice';
import RoleChip from './RoleChip';
import CustomPopover from 'src/components/CustomPopover';

const DepartmentChip = ({ permission, employee }) => {
  const { department, role: departRole } = permission;
  const theme = useTheme();
  const { roles } = useSelector(selectRolesData);
  const [anchorEl, setAnchorEl] = useState(null);

  const handlePopoverOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  const departmentRoles = roles.filter((role) => role.department_role);

  return (
    <>
      <Stack
        bgcolor={theme.palette.common.white}
        border={1}
        borderColor={
          department?.color_code?.hex
            ? department?.color_code?.hex
            : theme.palette.divider
        }
        borderRadius={0.5}
        direction={'row'}
        alignItems={'center'}
        px={1}
        py={0.5}
        spacing={1}
      >
        <Typography variant="subtitle1">{department?.name}</Typography>
        <Tooltip title="Change Role">
          <Avatar
            src={departRole?.icon}
            sx={{ width: 20, height: 20, cursor: 'pointer' }}
            onClick={handlePopoverOpen}
          />
        </Tooltip>
      </Stack>
      <CustomPopover
        anchorEl={anchorEl}
        open={open}
        onClose={handlePopoverClose}
      >
        <Stack
          spacing={1}
          p={1}
          sx={{
            maxHeight: '250px',
            overflowY: 'auto'
          }}
        >
          {departmentRoles.map((role) => (
            <RoleChip
              role={role}
              key={role.id}
              employee={employee}
              departRole={departRole}
              department={department}
            />
          ))}
        </Stack>
      </CustomPopover>
    </>
  );
};

export default DepartmentChip;
