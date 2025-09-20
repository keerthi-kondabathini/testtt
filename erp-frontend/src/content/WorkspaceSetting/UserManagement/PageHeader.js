import { Button, Stack, Typography } from '@mui/material';
import React, { useState } from 'react';
import CustomModal from 'src/components/CustomModal.js';
import InviteMember from './InviteMember';

const PageHeader = () => {
  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = () => {
    setOpenModal(!openModal);
  };

  return (
    <>
      <Stack
        direction={'row'}
        justifyContent={'space-between'}
        alignItems={'center'}
      >
        <Typography variant="h3" component="h3" gutterBottom>
          User Management
        </Typography>
        <Button size="small" variant="outlined" onClick={handleOpenModal}>
          Invite Members
        </Button>
      </Stack>
      <CustomModal open={openModal} onClose={handleOpenModal}>
        <InviteMember handleOpenModal={handleOpenModal} />
      </CustomModal>
    </>
  );
};

export default PageHeader;
