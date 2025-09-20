import {
  Box,
  Button,
  CircularProgress,
  Grid,
  Modal,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import AddTwoToneIcon from '@mui/icons-material/AddTwoTone';
// import { toast } from "react-toastify";
import { useDispatch, useSelector } from 'react-redux';
import {
  cleanMessageLog,
  createRoleAsync,
  selectMessage,
  selectStatus
} from 'src/slices/roleManagementSlice';
const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  minWidth: '40%',
  bgcolor: 'background.paper',
  border: 'none',
  p: 3,
  borderRadius: 2
};
const PageHeader = () => {
  const dispatch = useDispatch();
  const { success, error, ref } = useSelector(selectMessage);
  const isLoading = useSelector(selectStatus);
  const [isOpen, setIsOpen] = useState(false);
  const [roleName, setRoleName] = useState(null);

  const handleDialog = () => {
    setIsOpen(!isOpen);
  };
  const handleChange = (e) => {
    setRoleName(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      name: roleName.replace(/\s/g, '_'),
      code: roleName.toUpperCase().replace(/\s/g, '_'),
      weight: 1
    };
    dispatch(createRoleAsync({ endPoint: 'role', data }));
  };

  useEffect(() => {
    if (ref === 'rolePageHeader') {
      if (success) {
        setIsOpen(!isOpen);
        // toast.success(success);
        alert(success);
        dispatch(cleanMessageLog());
      }
      if (error) {
        // toast.error(error);
        alert(error);
        dispatch(cleanMessageLog());
      }
    }
  }, [success, error, ref, dispatch]);
  return (
    <>
      <Grid container justifyContent="space-between" alignItems="center">
        <Grid item>
          <Typography variant="h3" component="h3" gutterBottom>
            Role Management
          </Typography>
          <Typography variant="subtitle2">
            All aspects related to the app addons can be managed from this page
          </Typography>
        </Grid>
        <Grid item>
          <Button
            sx={{
              mt: { xs: 2, sm: 0 }
            }}
            variant="contained"
            onClick={handleDialog}
            endIcon={<AddTwoToneIcon fontSize="small" />}
          >
            Create Role
          </Button>
        </Grid>
      </Grid>
      <Modal
        disableAutoFocus
        open={isOpen}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modalStyle}>
          <Stack
            component={'form'}
            spacing={1}
            alignItems={'center'}
            onSubmit={handleSubmit}
          >
            <Typography
              variant="h3"
              component="h3"
              marginBottom={2}
              textAlign={'center'}
              gutterBottom
            >
              Create New Role
            </Typography>
            <TextField
              sx={{ width: '100%' }}
              id="outlined-basic"
              label="Role"
              variant="outlined"
              required={true}
              onChange={handleChange}
            />
            <Stack alignItems={'center'} spacing={1} direction={'row'}>
              <Button
                disabled={isLoading.createRole}
                type="submit"
                variant="contained"
                color="primary"
                startIcon={
                  isLoading.createRole && <CircularProgress size={14} />
                }
              >
                Add
              </Button>
              <Button
                disabled={isLoading.createRole}
                type="button"
                onClick={handleDialog}
                variant="contained"
                color="error"
              >
                Cancel
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Modal>
    </>
  );
};

export default PageHeader;
