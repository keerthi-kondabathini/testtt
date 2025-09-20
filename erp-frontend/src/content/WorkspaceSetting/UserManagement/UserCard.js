import { Avatar, Stack, Typography, useTheme, Box } from '@mui/material';
import { useSelector } from 'react-redux';
import { selectLoggedUserData } from 'src/slices/authSlice';

const getAvatarFilter = (theme) => {
  return theme.palette.mode === 'light'
    ? 'brightness(100) saturate(50%) invert(50%) sepia(0%) saturate(100%) hue-rotate(0deg) brightness(0%) contrast(60%)'
    : 'brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(100%) hue-rotate(0deg) brightness(1000%) contrast(60%)';
};

const UserCard = ({ employee }) => {
  const theme = useTheme();
  const { user, is_workspace_admin } = employee;
  const { workspace } = useSelector(selectLoggedUserData);

  const isOwner = workspace.owner === user.id;
  return (
    <Stack direction={'row'} alignItems={'start'} spacing={1}>
      <Avatar src={user?.avatar || ''} />
      <Box>
        <Stack direction={'row'} alignItems={'center'} gap={0.4}>
          <Typography variant="h5">{user?.name || user?.username}</Typography>
          {isOwner && (
            <Avatar
              src="/static/images/staffManage/workspaceOwner.svg"
              sx={{
                width: 24,
                height: 24,
                p: 0.2,
                filter: getAvatarFilter(theme)
              }}
            />
          )}
          {is_workspace_admin && !isOwner && (
            <Avatar
              src="/static/images/staffManage/workspaceAdmin.svg"
              sx={{
                width: 20,
                height: 20,
                p: 0.2,
                filter: getAvatarFilter(theme)
              }}
            />
          )}
        </Stack>
        <Typography variant="subtitle2">{user?.email}</Typography>
      </Box>
    </Stack>
  );
};

export default UserCard;
