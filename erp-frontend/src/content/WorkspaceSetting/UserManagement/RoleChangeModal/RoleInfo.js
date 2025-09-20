import {
  Avatar,
  Divider,
  Popover,
  Stack,
  Typography,
  useTheme
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import { useState } from 'react';
import CustomPopover from 'src/components/CustomPopover';
import { capitalizeAndRemoveChar } from 'src/services/commonService';
const getPermissions = (roleType) => {
  switch (roleType) {
    case 'Department_Admin':
      return ['View', 'Create', 'Approve', 'Delete'];
    case 'Approve':
      return ['View', 'Create', 'Approve'];
    case 'Create':
      return ['View', 'Create'];
    case 'View':
      return ['View'];
    default:
      return [];
  }
};
const getRoleImage = (permissionType) => {
  const initialPath = '/static/images/rolesImage/';
  switch (permissionType) {
    case 'View':
      return `${initialPath}view.svg`;
    case 'Create':
      return `${initialPath}create.svg`;
    case 'Approve':
      return `${initialPath}approve.svg`;
    case 'Delete':
      return `${initialPath}delete.svg`;
    default:
      return ''; // Default image if none matches
  }
};

const RoleInfo = ({ role }) => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const handlePopoverOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  return (
    <>
      <Stack spacing={1} alignItems="center">
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          border={1}
          borderColor={theme.palette.divider}
          p={1}
          borderRadius={0.5}
        >
          <Avatar src={role?.icon} sx={{ width: 25, height: 25 }} />
          <Typography variant="h6">
            {capitalizeAndRemoveChar(role?.name)}
          </Typography>
          <InfoIcon
            fontSize="20"
            sx={{ cursor: 'pointer' }}
            aria-haspopup="true"
            onMouseEnter={handlePopoverOpen}
            onMouseLeave={handlePopoverClose}
          />
        </Stack>
      </Stack>
      <CustomPopover
        sx={{ pointerEvents: 'none' }}
        anchorEl={anchorEl}
        open={open}
        onClose={handlePopoverClose}
      >
        <Typography variant="subtitle1" p={1}>
          Permissions for this role
        </Typography>
        <Divider />
        <Stack p={1} spacing={1}>
          {getPermissions(role?.name).map((perm) => (
            <Stack key={perm} direction="row" alignItems="center" spacing={1}>
              <Avatar src={getRoleImage(perm)} sx={{ width: 20, height: 20 }} />
              <Typography variant="subtitle1">{perm}</Typography>
            </Stack>
          ))}
        </Stack>
      </CustomPopover>
    </>
  );
};
export default RoleInfo;
