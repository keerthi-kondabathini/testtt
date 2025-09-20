import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Divider,
  Modal,
  Stack,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import RoleInfo from './RoleInfo';
import { useSelector } from 'react-redux';
import { selectEmployeeData } from 'src/slices/employeeSlice';

const RoleChangeModal = ({
  openModal,
  handleModal,
  departRole,
  role,
  department,
  user,
  handleRoleConfirm
}) => {
  const theme = useTheme();
  const { status } = useSelector(selectEmployeeData);

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    maxWidth: 500,
    bgcolor: 'background.paper',
    border: 'none',
    p: 3,
    borderRadius: 1
  };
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
                borderColor: department?.color_code?.hex
                  ? department?.color_code?.hex
                  : theme.palette.divider,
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
              <Button
                variant="outlined"
                onClick={handleModal}
                color="warning"
                disabled={status.updateEmployee}
              >
                Cancel
              </Button>
              <Button
                variant="outlined"
                color="success"
                onClick={handleRoleConfirm}
                disabled={status.updateEmployee}
                startIcon={
                  status.updateEmployee ? (
                    <CircularProgress size={'1rem'} />
                  ) : (
                    ''
                  )
                }
              >
                Confirm
              </Button>
            </Stack>
          </Stack>
        </Stack>
      </Box>
    </Modal>
  );
};

export default RoleChangeModal;
