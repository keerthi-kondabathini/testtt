import { Box, Modal } from '@mui/material';

const CustomModal = ({ open, onClose, children }) => {
  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    maxWidth: 450,
    bgcolor: 'background.paper',
    border: 'none',
    py: 2,
    px: 2,
    borderRadius: 1
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="confirmation-modal-title"
      aria-describedby="confirmation-modal-description"
    >
      <Box sx={modalStyle}>{children}</Box>
    </Modal>
  );
};

export default CustomModal;
