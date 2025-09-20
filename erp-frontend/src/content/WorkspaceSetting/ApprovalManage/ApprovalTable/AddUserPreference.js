import React, { useEffect, useMemo, useRef, useState } from 'react';
import { IconButton, List, Stack, Tooltip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CustomPopover from 'src/components/CustomPopover';
import Scrollbar from 'src/components/Scrollbar';
import UserPreferenceList from './UserPreferenceList';
import UserBox from './UserBox';

const AddUserPreference = ({ option, approvers, path }) => {
  const [openPopover, setOpenPopover] = useState(null);
  const canAddMoreUserPreference = useRef(true);

  const { approver, approverIndex } = useMemo(() => {
    const index = approvers.findIndex(
      (approver) =>
        approver.title.toLowerCase().trim() ===
        option.title.toLowerCase().trim()
    );
    return {
      approver: index !== -1 ? approvers[index] : null,
      approverIndex: index !== -1 ? index : null
    };
  }, [approvers, option.title]);

  const handlePopoverOpen = (event) => {
    setOpenPopover(event.currentTarget);
  };

  const handlePopoverClose = (event) => {
    if (approver?.user_preference?.length === 3) {
      canAddMoreUserPreference.current = false;
    }
    setOpenPopover(null);
  };

  if (!approver) return null;
  return (
    <Stack
      direction={'row'}
      alignItems={'center'}
      gap={0.5}
      onClick={(event) => event.stopPropagation()}
    >
      <Stack direction={'row'} gap={0.5}>
        {approver?.user_preference?.map((user, userIndex) => (
          <UserBox
            user={user}
            key={user.id}
            userIndex={userIndex}
            userPrefLength={approver?.user_preference?.length}
            approver={approver}
            path={path}
            approverIndex={approverIndex}
            canAddMoreUserPreference={canAddMoreUserPreference}
          />
        ))}
      </Stack>
      {canAddMoreUserPreference.current && (
        <Tooltip title="Add User Preference">
          <IconButton sx={{ p: 0 }} size="small" onClick={handlePopoverOpen}>
            <AddIcon />
          </IconButton>
        </Tooltip>
      )}
      <CustomPopover
        anchorEl={openPopover}
        open={Boolean(openPopover)}
        onClose={handlePopoverClose}
      >
        <Scrollbar maxHeight={300}>
          <List dense>
            {option?.user_preference?.map((user) => (
              <UserPreferenceList
                option={option}
                key={user.id}
                user={user}
                approver={approver}
                approverIndex={approverIndex}
                path={path}
              />
            ))}
          </List>
        </Scrollbar>
      </CustomPopover>
    </Stack>
  );
};

export default AddUserPreference;
