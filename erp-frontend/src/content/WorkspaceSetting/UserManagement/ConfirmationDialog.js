import {
  Avatar,
  Box,
  Button,
  Divider,
  Modal,
  Stack,
  Popover,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import React, { useRef, useState } from 'react';

const ChangeRoleConfirmationModal = ({
  openModal,
  handleModal,
  departRole,
  role,
  department,
  user,
  handleConfirm
}) => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const currentRole = useRef(null);

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    maxWidth: 460,
    bgcolor: 'background.paper',
    border: 'none',
    p: 3,
    borderRadius: 1
  };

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

  const handlePopoverOpen = (event, roleType) => {
    setAnchorEl(event.currentTarget);
    currentRole.current = roleType;
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
    currentRole.current = null;
  };

  const open = Boolean(anchorEl);

  const RoleInfo = ({ role }) => (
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
        <Avatar sx={{ width: 25, height: 25 }} />
        <Typography variant="h6">{role?.name}</Typography>
        <HelpOutlineIcon
          fontSize="20"
          sx={{ cursor: 'pointer' }}
          aria-owns={open ? 'mouse-over-popover' : undefined}
          aria-haspopup="true"
          onMouseEnter={(e) => handlePopoverOpen(e, role?.name)}
          onMouseLeave={handlePopoverClose}
        />
      </Stack>
    </Stack>
  );

  return (
    <Modal
      open={openModal}
      onClose={handleModal}
      aria-labelledby="confirmation-modal-title"
      aria-describedby="confirmation-modal-description"
    >
      <Box sx={modalStyle}>
        <Stack spacing={2}>
          <Typography variant="h4" color="primary" textAlign="center">
            Confirm Role Change
          </Typography>
          <Divider />
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar src={user?.avatar || ''} />
              <Typography variant="h4">
                {user?.name || user?.username}
              </Typography>
            </Stack>
            <Typography
              sx={{
                border: 1,
                borderColor: theme.palette.divider,
                p: 1,
                borderRadius: 0.5
              }}
            >
              {department?.name}
            </Typography>
          </Stack>
          <Stack alignItems="center" spacing={1}>
            <Stack direction="row" spacing={2} alignItems={'center'}>
              <RoleInfo role={departRole} />
              <ArrowRightAltIcon />
              <RoleInfo role={role} />
            </Stack>
            <Typography variant="subtitle2">
              Are you sure you want to change the role?
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" onClick={handleModal} color="warning">
                Cancel
              </Button>
              <Button
                variant="outlined"
                color="success"
                onClick={handleConfirm}
              >
                Confirm
              </Button>
            </Stack>
          </Stack>
        </Stack>
        <Popover
          id="mouse-over-popover"
          sx={{
            pointerEvents: 'none'
          }}
          open={open}
          anchorEl={anchorEl}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left'
          }}
          onClose={handlePopoverClose}
          disableRestoreFocus
        >
          <Typography variant="subtitle1" p={1}>
            Permissions for this role
          </Typography>
          <Divider />
          <Stack p={1} spacing={1}>
            {getPermissions(currentRole.current).map((perm) => (
              <Stack key={perm} direction="row" alignItems="center" spacing={1}>
                <Avatar sx={{ width: 20, height: 20 }} />
                <Typography variant="subtitle1">{perm}</Typography>
              </Stack>
            ))}
          </Stack>
        </Popover>
      </Box>
    </Modal>
  );
};

export default ChangeRoleConfirmationModal;

// import {
//   Avatar,
//   Box,
//   Button,
//   Divider,
//   Modal,
//   Stack,
//   Popover,
//   Typography
// } from '@mui/material';
// import { useTheme } from '@mui/material';
// import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
// import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
// import React, { useRef, useState } from 'react';

// const ChangeRoleConfirmationModal = ({
//   openModal,
//   handleModal,
//   departRole,
//   role,
//   department,
//   user,
//   handleConfirm
// }) => {
//   const theme = useTheme();
//   const [anchorEl, setAnchorEl] = useState(null);
//   const currentRole = useRef(null);
//   // const [currentRole, setCurrentRole] = useState(null);

//   const modalStyle = {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)',
//     width: '90%',
//     maxWidth: 460,
//     bgcolor: 'background.paper',
//     border: 'none',
//     p: 3,
//     borderRadius: 1
//   };

//   const getPermissions = (roleType) => {
//     switch (roleType) {
//       case 'Department_Admin':
//         return ['View', 'Create', 'Approve', 'Delete'];
//       case 'Approve':
//         return ['View', 'Create', 'Approve'];
//       case 'Create':
//         return ['View', 'Create'];
//       case 'View':
//         return ['View'];
//       default:
//         return [];
//     }
//   };

//   const renderPermissions = (roleType) => {
//     const permissions = getPermissions(roleType);
//     return permissions.map((perm) => (
//       <Stack key={perm} direction="row" alignItems="center" spacing={1}>
//         <Avatar sx={{ width: 20, height: 20 }} />
//         <Typography variant="subtitle1">{perm}</Typography>
//       </Stack>
//     ));
//   };

//   const handlePopoverOpen = (event, roleType) => {
//     setAnchorEl(event.currentTarget);
//     currentRole.current = roleType;
//   };

//   const handlePopoverClose = () => {
//     setAnchorEl(null);
//     currentRole.current = null;
//   };

//   const open = Boolean(anchorEl);

//   return (
//     <Modal
//       open={openModal}
//       onClose={handleModal}
//       aria-labelledby="confirmation-modal-title"
//       aria-describedby="confirmation-modal-description"
//     >
//       <Box sx={modalStyle}>
//         <Stack spacing={2}>
//           <Typography variant="h4" color="primary" textAlign="center">
//             Confirm Role Change
//           </Typography>
//           <Divider />
//           <Stack
//             direction="row"
//             justifyContent="space-between"
//             alignItems="center"
//           >
//             <Stack direction="row" spacing={2} alignItems="center">
//               <Avatar src={user?.avatar || ''} />
//               <Typography variant="h4">
//                 {user?.name || user?.username}
//               </Typography>
//             </Stack>
//             <Typography
//               sx={{
//                 border: 1,
//                 borderColor: theme.palette.divider,
//                 p: 1,
//                 borderRadius: 0.5
//               }}
//             >
//               {department?.name}
//             </Typography>
//           </Stack>
//           <Stack alignItems="center" spacing={1}>
//             <Stack direction="row" spacing={2} alignItems={'center'}>
//               <Stack spacing={1} alignItems="center">
//                 <Stack
//                   direction="row"
//                   alignItems="center"
//                   spacing={1}
//                   border={1}
//                   borderColor={theme.palette.divider}
//                   p={1}
//                   borderRadius={0.5}
//                 >
//                   <Avatar sx={{ width: 25, height: 25 }} />
//                   <Typography variant="h6">{departRole?.name}</Typography>
//                   <HelpOutlineIcon
//                     fontSize="20"
//                     sx={{ cursor: 'pointer' }}
//                     aria-owns={open ? 'mouse-over-popover' : undefined}
//                     aria-haspopup="true"
//                     onMouseEnter={(e) => handlePopoverOpen(e, departRole?.name)}
//                     onMouseLeave={handlePopoverClose}
//                   />
//                 </Stack>
//               </Stack>
//               <ArrowRightAltIcon />
//               <Stack spacing={1} alignItems="center">
//                 <Stack
//                   direction="row"
//                   alignItems="center"
//                   spacing={1}
//                   border={1}
//                   borderColor={theme.palette.divider}
//                   p={1}
//                   borderRadius={0.5}
//                 >
//                   <Avatar sx={{ width: 25, height: 25 }} />
//                   <Typography variant="h6">{role?.name}</Typography>
//                   <HelpOutlineIcon
//                     fontSize="20"
//                     sx={{ cursor: 'pointer' }}
//                     aria-owns={open ? 'mouse-over-popover' : undefined}
//                     aria-haspopup="true"
//                     onMouseEnter={(e) => handlePopoverOpen(e, role?.name)}
//                     onMouseLeave={handlePopoverClose}
//                   />
//                 </Stack>
//               </Stack>
//             </Stack>
//             <Typography variant="subtitle2">
//               Are you sure you want to change the role?
//             </Typography>
//             <Stack direction="row" spacing={1}>
//               <Button variant="outlined" onClick={handleModal} color="warning">
//                 Cancel
//               </Button>
//               <Button
//                 variant="outlined"
//                 color="success"
//                 onClick={handleConfirm}
//               >
//                 Confirm
//               </Button>
//             </Stack>
//           </Stack>
//         </Stack>
//         <Popover
//           id="mouse-over-popover"
//           sx={{
//             pointerEvents: 'none'
//           }}
//           open={open}
//           anchorEl={anchorEl}
//           anchorOrigin={{
//             vertical: 'bottom',
//             horizontal: 'left'
//           }}
//           transformOrigin={{
//             vertical: 'top',
//             horizontal: 'left'
//           }}
//           onClose={handlePopoverClose}
//           disableRestoreFocus
//         >
//           <Typography variant="subtitle1" p={1}>
//             Permissions for this role
//           </Typography>
//           <Divider />
//           <Stack p={1} spacing={1}>
//             {renderPermissions(currentRole.current)}
//           </Stack>
//         </Popover>
//       </Box>
//     </Modal>
//   );
// };

// export default ChangeRoleConfirmationModal;

// import {
//   Avatar,
//   Box,
//   Button,
//   Divider,
//   Modal,
//   Stack,
//   Typography
// } from '@mui/material';
// import { useTheme } from '@mui/material';
// import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

// const ChangeRoleConfirmationModal = ({
//   openModal,
//   handleModal,
//   departRole,
//   role,
//   department,
//   user,
//   handleConfirm
// }) => {
//   const theme = useTheme();

//   const modalStyle = {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)',
//     width: '90%',
//     maxWidth: 500,
//     bgcolor: 'background.paper',
//     border: 'none',
//     p: 3,
//     borderRadius: 1
//   };

//   const getPermissions = (roleType) => {
//     switch (roleType) {
//       case 'Department_Admin':
//         return ['View', 'Create', 'Approve', 'Delete'];
//       case 'Approve':
//         return ['View', 'Create', 'Approve'];
//       case 'Create':
//         return ['View', 'Create'];
//       case 'View':
//         return ['View'];
//       default:
//         return [];
//     }
//   };

//   const renderPermissions = (roleType) => {
//     const permissions = getPermissions(roleType);
//     return permissions.map((perm) => (
//       <Stack key={perm} direction="row" alignItems="center" spacing={1}>
//         <Avatar sx={{ width: 20, height: 20 }} />
//         <Typography variant="subtitle1">{perm}</Typography>
//       </Stack>
//     ));
//   };

//   return (
//     <Modal
//       open={openModal}
//       onClose={handleModal}
//       aria-labelledby="confirmation-modal-title"
//       aria-describedby="confirmation-modal-description"
//     >
//       <Box sx={modalStyle}>
//         <Stack spacing={2}>
//           <Typography variant="h4" color="primary" textAlign="center">
//             Confirm Role Change
//           </Typography>
//           <Divider />
//           <Stack
//             direction="row"
//             justifyContent="space-between"
//             alignItems="center"
//           >
//             <Stack direction="row" spacing={2} alignItems="center">
//               <Avatar src={user?.avatar || ''} />
//               <Typography variant="h4">
//                 {user?.name || user?.username}
//               </Typography>
//             </Stack>
//             <Typography
//               spacing={1}
//               border={1}
//               borderColor={theme.palette.divider}
//               p={1}
//               borderRadius={0.5}
//             >
//               {department?.name}
//             </Typography>
//           </Stack>
//           <Stack alignItems="center" spacing={1}>
//             <Stack direction="row" spacing={1}>
//               <Stack spacing={1} alignItems="center">
//                 <Stack
//                   direction="row"
//                   alignItems="center"
//                   spacing={1}
//                   border={1}
//                   borderColor={theme.palette.divider}
//                   p={1}
//                   borderRadius={0.5}
//                 >
//                   <Typography variant="h4">{departRole?.name}</Typography>
//                   <Avatar sx={{ width: 20, height: 20 }} />
//                 </Stack>
//                 {renderPermissions(departRole?.name)}
//               </Stack>
//               <ArrowRightAltIcon />
//               <Stack spacing={1} alignItems="center">
//                 <Stack
//                   direction="row"
//                   alignItems="center"
//                   spacing={1}
//                   border={1}
//                   borderColor={theme.palette.divider}
//                   p={1}
//                   borderRadius={0.5}
//                 >
//                   <Typography variant="h4">{role?.name}</Typography>
//                   <Avatar sx={{ width: 20, height: 20 }} />
//                 </Stack>
//                 {renderPermissions(role?.name)}
//               </Stack>
//             </Stack>
//             <Typography variant="subtitle2">
//               Are you sure you want to change the role?
//             </Typography>
//             <Stack direction="row" spacing={1}>
//               <Button variant="outlined" onClick={handleModal} color="warning">
//                 Cancel
//               </Button>
//               <Button
//                 variant="outlined"
//                 color="success"
//                 onClick={handleConfirm}
//               >
//                 Confirm
//               </Button>
//             </Stack>
//           </Stack>
//         </Stack>
//       </Box>
//     </Modal>
//   );
// };

// export default ChangeRoleConfirmationModal;
