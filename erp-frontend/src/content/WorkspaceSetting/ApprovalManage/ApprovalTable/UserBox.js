import {
  Avatar,
  Badge,
  Box,
  Button,
  Grid,
  IconButton,
  Stack,
  styled,
  Typography
} from '@mui/material';
import { useFormikContext } from 'formik';
import React, { useState } from 'react';
import CustomPopover from 'src/components/CustomPopover';
import ClearIcon from '@mui/icons-material/Clear';
import Scrollbar from 'src/components/Scrollbar';
const CustomBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    height: 'auto', // Set height to auto
    borderRadius: '50%', // Make it circular
    padding: 0.5, // Adjust padding
    opacity: 0, // Hidden by default
    top: 2, // Adjust positioning
    right: 2, // Adjust positioning
    minWidth: 'auto', // Remove default minimum width
    transition: 'opacity 0.5s ease', // Smooth transition
    cursor: 'pointer'
  }
}));
const getOrdinalSuffix = (prefNumber) => {
  if (prefNumber === 1) return 'st';
  if (prefNumber === 2) return 'nd';
  if (prefNumber === 3) return 'rd';
};
const UserBox = ({
  approver,
  user,
  userPrefLength,
  userIndex,
  path,
  approverIndex,
  canAddMoreUserPreference
}) => {
  const { setFieldValue } = useFormikContext();
  const [openPopover, setOpenPopover] = useState(null);
  const handlePopoverOpen = (event) => {
    event.stopPropagation();
    setOpenPopover(event.currentTarget);
  };

  const handlePopoverClose = (event) => {
    event.stopPropagation();
    setOpenPopover(null);
  };

  const handlePrefernceOrder = (prefNumber) => {
    if (prefNumber === userIndex) {
      // No change if the preference number is the same
      return;
    }

    // Create a copy of the current user preference
    let userPreference = [...approver.user_preference];
    // const currentItem = userPreference[userIndex]; // The item currently at userIndex

    // Remove the item from its current position
    userPreference.splice(userIndex, 1);

    // Insert the item at the new preference position
    userPreference.splice(prefNumber, 0, user);

    // Update the state with the new preference array
    let approverData = { ...approver, user_preference: userPreference };
    setFieldValue(`${path}.${approverIndex}`, approverData);
  };

  const handleRemoveUser = () => {
    let userPreference = [...approver.user_preference];
    userPreference = userPreference.filter((item) => item.id !== user.id);

    let approverData = { ...approver, user_preference: userPreference };
    setFieldValue(`${path}.${approverIndex}`, approverData);
    if (userPreference?.length < 3) {
      canAddMoreUserPreference.current = true;
    }
  };

  const displayName = user ? user.name || user.username : '';
  const avatarContent = !user?.avatar && displayName.charAt(0).toUpperCase();
  return (
    <>
      <Box
        sx={{
          position: 'relative', // Required for absolute positioning of Badge
          display: 'inline-block',
          '&:hover .MuiBadge-badge': {
            opacity: 1 // Show Badge content on hover
          }
        }}
      >
        <CustomBadge
          color="secondary"
          badgeContent={
            <IconButton
              sx={{ p: 0 }}
              color="inherit"
              onClick={handleRemoveUser}
            >
              <ClearIcon sx={{ fontSize: 10 }} />
            </IconButton>
          }
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'right'
          }}
        >
          <Avatar
            src={user?.avatar}
            sx={{ width: 22, height: 22 }}
            onClick={handlePopoverOpen}
          >
            {avatarContent}
          </Avatar>
        </CustomBadge>
      </Box>
      <CustomPopover
        anchorEl={openPopover}
        open={Boolean(openPopover)}
        onClose={handlePopoverClose}
      >
        <Scrollbar maxHeight={300}>
          <Grid container spacing={2} width={400} alignItems={'center'}>
            <Grid item xs={12} sm={5}>
              <Avatar
                variant="square"
                src={user?.avatar}
                sx={{
                  width: '100%',
                  height: 150
                }}
              >
                {avatarContent}
              </Avatar>
            </Grid>
            <Grid item xs={12} sm={7}>
              <Typography
                variant="h4"
                textTransform={'capitalize'}
                gutterBottom
              >
                {displayName}
              </Typography>
              <Typography variant="subtitle1" color="textSecondary">
                {user?.email}
              </Typography>
              <Typography variant="subtitle1" mt={1}>
                Preference :
              </Typography>
              <Stack direction="row" spacing={1} mt={1}>
                {Array.from({ length: userPrefLength }).map((_, index) => (
                  <Button
                    key={index + 1}
                    onClick={() => handlePrefernceOrder(index)}
                    size="small"
                    color="primary"
                    variant={userIndex === index ? 'contained' : 'outlined'}
                  >
                    {`${index + 1}${getOrdinalSuffix(index + 1)}`}
                  </Button>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Scrollbar>
      </CustomPopover>
    </>
  );
};

export default UserBox;
