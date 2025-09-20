import { Button, Grid, Typography } from '@mui/material';
import React from 'react';
import CommonModal from 'src/components/CommonModal.js';
import { useState } from 'react';
import DepartmentForm from './DepartmentForm';

const PageHeader = () => {
  const [openModal, setOpenModal] = useState(false);
  const handleModal = () => {
    setOpenModal(!openModal);
  };
  return (
    <>
      <Grid container justifyContent="space-between" alignItems="center">
        <Grid item>
          <Typography variant="h3" component="h3" gutterBottom>
            Department Management
          </Typography>
        </Grid>
        <Grid item>
          <Button
            sx={{
              mt: { xs: 2, sm: 0 }
            }}
            size="small"
            variant="outlined"
            onClick={handleModal}
          >
            Create department
          </Button>
        </Grid>
      </Grid>
      <CommonModal
        open={openModal}
        handleModal={handleModal}
        title={'Create New Department'}
        maxWidth={'md'}
      >
        <DepartmentForm handleModal={handleModal} />
      </CommonModal>
    </>
  );
};

export default PageHeader;
