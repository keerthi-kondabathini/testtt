import {
  Avatar,
  Checkbox,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText
} from '@mui/material';
import { useFormikContext } from 'formik';
import React from 'react';
import { toast } from 'react-toastify';

const UserPreferenceList = ({ user, approver, approverIndex, path }) => {
  const { setFieldValue } = useFormikContext();

  const handleCheckboxChange = (event) => {
    const { checked } = event.target;

    if (checked) {
      // Adding a new user
      let userPreference = [...approver.user_preference, user];

      if (userPreference.length > 3) {
        // Show message and prevent adding more users
        toast.info('You cannot add more than three user preference.');
        return; // Exit the function to prevent further processing
      }

      // Update the approver data
      let approverData = { ...approver, user_preference: userPreference };
      setFieldValue(`${path}.${approverIndex}`, approverData);
    } else {
      // Removing a user
      let userPreference = [...approver.user_preference];
      const userIndex = userPreference.findIndex(
        (userPref) => userPref.id === user.id
      );

      if (userIndex !== -1) {
        userPreference.splice(userIndex, 1); // Remove the user from the array
      }

      // Update the approver data
      let approverData = { ...approver, user_preference: userPreference };
      setFieldValue(`${path}.${approverIndex}`, approverData);
    }
  };

  const isChecked =
    approver?.user_preference?.some((userPref) => userPref.id === user.id) ||
    false;
  const displayName = user ? user.name || user.username : '';
  const avatarContent = !user?.avatar && displayName.charAt(0).toUpperCase();
  return (
    <ListItem sx={{ width: 200 }} disablePadding>
      <ListItemButton>
        <ListItemAvatar sx={{ minWidth: 'auto' }}>
          <Avatar
            sx={{ width: 22, height: 22 }}
            alt={displayName}
            src={user?.avatar} // Ensure the option has an avatar property
          >
            {avatarContent}
          </Avatar>
        </ListItemAvatar>
        <ListItemText sx={{ ml: 1 }} primary={displayName} />
        <Checkbox
          edge="end"
          size="small"
          checked={isChecked}
          onChange={handleCheckboxChange}
        />
      </ListItemButton>
    </ListItem>
  );
};

export default UserPreferenceList;
