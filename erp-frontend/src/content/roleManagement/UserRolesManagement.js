import {
  Autocomplete,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  Divider,
  Modal,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import PersonIcon from '@mui/icons-material/Person';
import { useSelector } from 'react-redux';
import { requestApi } from 'src/mocks/request';
import { selectRoles } from 'src/slices/roleManagementSlice';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: 'background.paper',
  border: 'none',
  p: 3,
  borderRadius: 2
};
const closeStyle = {
  position: 'absolute',
  top: 10,
  cursor: 'pointer',
  right: 10
};
const UserRolesManagement = () => {
  const roles = useSelector(selectRoles);
  // console.log(roles, 'roles');
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [userRoles, setUserRoles] = useState([]);
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const handleDialog = () => {
    setIsOpen(!isOpen);
  };
  function getRoleNameById(roleId) {
    const foundObject = roles.find((role) => role.id === roleId);

    if (foundObject) {
      return foundObject?.name;
    } else {
      return null;
    }
  }
  const addUserRole = async (data) => {
    try {
      setIsLoading(true);
      const response = await requestApi.createData({
        endPoint: 'userrole',
        data
      });
      setIsLoading(false);
      if (response?.status === 'SUCCESS') {
        setSelectedRole(null);
        setUserRoles([...userRoles, response?.data]);
      } else {
        console.log(response?.message);
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  };
  const deleteUserRole = async (id) => {
    try {
      const response = await requestApi.deleteData({
        endPoint: 'userrole',
        id,
        deleteType: 'delete'
      });
      if (response?.status === 'SUCCESS') {
        const data = userRoles.filter((userRole) => userRole?.id !== id);
        setUserRoles(data);
      } else {
        console.log(response?.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const getAllUserRole = async () => {
    try {
      const response = await requestApi.getData({
        endPoint: 'userrole',
        query: { isDeleted: false, userId: selectedUser?.id }
      });
      if (response?.status === 'SUCCESS') {
        setUserRoles(response?.data?.data);
      } else {
        console.log(response?.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleAssignRole = () => {
    if (selectedRole) {
      const data = { userId: selectedUser?.id, roleId: selectedRole?.id };
      addUserRole(data);
    }
  };
  //   let isMounted = true;
  const getUserOption = async () => {
    if (!query) {
      //   isMounted && setUsers([]);
      return null;
    }
    try {
      const response = await requestApi.getData({
        endPoint: 'user',
        query: { username: { $regex: query } }
      });
      if (response?.status === 'SUCCESS') {
        setUsers([...response?.data?.data, '']);
      } else {
        console.log(response?.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    let clearTime = setTimeout(() => {
      getUserOption();
    }, 500);
    return () => {
      //   isMounted = false;
      clearTimeout(clearTime);
    };
  }, [query]);
  useEffect(() => {
    if (selectedUser) {
      getAllUserRole();
    }
  }, [selectedUser]);
  return (
    <>
      <Card sx={{ padding: 2 }}>
        <Typography
          marginBottom={2}
          marginLeft={1}
          variant="h4"
          component="h3"
          gutterBottom
        >
          Manage User Roles
        </Typography>
        <Autocomplete
          sx={{ width: 300 }}
          disablePortal
          onChange={(event, value) => {
            setSelectedUser(value);
          }}
          options={users}
          inputValue={query}
          onInputChange={(event, value) => setQuery(value)}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => (option ? option?.username : '')}
          renderInput={(params) => (
            <TextField fullWidth {...params} label="Select User" />
          )}
        />
        {selectedUser && (
          <Button
            variant="contained"
            sx={{ marginTop: 2 }}
            onClick={handleDialog}
          >
            All Role Assigned
          </Button>
        )}
      </Card>
      <Modal
        disableAutoFocus
        open={isOpen}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modalStyle}>
          <ClearIcon sx={closeStyle} onClick={handleDialog} />
          <Stack spacing={2}>
            <Box>
              <Typography
                display={'flex'}
                justifyContent={'center'}
                alignItems={'center'}
                variant="h3"
                component="h3"
                marginBottom={2}
                gutterBottom
              >
                <PersonIcon sx={{ fontSize: 30 }} />{' '}
                {selectedUser?.username || selectedUser?.name}
              </Typography>
            </Box>
            <Stack direction="row" gap={1} flexWrap={'wrap'}>
              {userRoles && userRoles.length > 0 ? (
                userRoles.map((userRole) => (
                  <Chip
                    key={userRole?.id}
                    label={getRoleNameById(userRole?.roleId)}
                    color="primary"
                    variant="filled"
                    onDelete={() => deleteUserRole(userRole?.id)}
                  />
                ))
              ) : (
                <Typography
                  variant="h5"
                  component="h3"
                  marginBottom={1}
                  marginLeft={1}
                  color={'error'}
                  gutterBottom
                >
                  No roles assigned
                </Typography>
              )}
            </Stack>
            <Divider />
            <Box display="flex" gap={'10px'}>
              <Autocomplete
                sx={{ flex: 1 }}
                disablePortal
                // loading={true}
                value={selectedRole}
                onChange={(event, value) => setSelectedRole(value)}
                options={roles}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                getOptionLabel={(option) => option.name}
                renderInput={(params) => (
                  <TextField fullWidth {...params} label="Select Role" />
                )}
              />
              <Button
                disabled={isLoading || !selectedRole}
                type="button"
                variant="contained"
                color="primary"
                startIcon={isLoading && <CircularProgress size={14} />}
                onClick={handleAssignRole}
              >
                Assign role
              </Button>
            </Box>
          </Stack>
        </Box>
      </Modal>
    </>
  );
};

export default UserRolesManagement;
