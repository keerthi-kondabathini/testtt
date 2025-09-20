import { Avatar, Chip, Typography } from '@mui/material';
import React from 'react';

const SelectedApproverChip = ({ approvers = [], value, showOr }) => {
  // Find the approver whose title matches the provided value's title
  const matchedApprover = approvers.find(
    (approver) =>
      approver.title.toLowerCase().trim() === value.title.toLowerCase().trim()
  );

  // Determine the avatar src and alt text
  const avatarSrc = matchedApprover?.user_preference?.[0]?.avatar;
  const user = matchedApprover?.user_preference?.[0];
  const avatarAlt = user?.name || user?.username;
  return (
    <>
      <Chip
        avatar={
          matchedApprover?.user_preference?.length ? (
            <Avatar src={avatarSrc} alt={avatarAlt}>
              {!avatarSrc && avatarAlt.charAt(0).toUpperCase()}
            </Avatar>
          ) : null
        }
        label={value.title}
        // onDelete={(event) => handleDelete(event, value)}
      />
      {showOr && <Typography variant="body2">or</Typography>}
    </>
  );
};

export default SelectedApproverChip;

// const handleDelete = (event, valueToDelete) => {
//   event.stopPropagation();
//   event.preventDefault();
//   // Create a new array excluding the deleted value
//   setSelectedApprovers((prevApprovers) => {
//     const updatedApprovers = prevApprovers.filter(
//       (approver) =>
//         approver.title.toLowerCase().trim() !==
//         valueToDelete.title.toLowerCase().trim()
//     );
//     return updatedApprovers;
//   });
//   const updatedApprovers =
//     reviewer?.approvers?.filter(
//       (approver) =>
//         approver.title.toLowerCase().trim() !==
//         valueToDelete.title.toLowerCase().trim()
//     ) || [];
//   setFieldValue(path, updatedApprovers);
// };
