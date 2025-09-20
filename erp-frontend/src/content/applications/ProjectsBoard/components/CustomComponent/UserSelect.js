import React, { useEffect, useState } from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import {
  TextField,
  Avatar,
  Tooltip,
  Menu,
  Box,
  Typography,
  AvatarGroup
} from '@mui/material';

import { Axios } from '../../../../../services/axios';
import CustomPopover from 'src/components/CustomPopover';

export default function UserSelect({
  updatedAssigne,
  assignee,
  collaborators,
  sideDrawer,
  assineeTask,
  CollaboratorsTask,
  newAssignee,
  setAssigneeId,
  id
}) {
  const [getUserOptions, setGetUserOptions] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [initialRender, setInitialRender] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [tempAssinee, setTempAssinee] = useState(null);
  const open = Boolean(anchorEl);

  // UseEffect
  useEffect(() => {
    if (initialRender) {
      fetchUsers();
    }
  }, [initialRender]);

  useEffect(() => {
    if (assignee) {
      setSelectedUser({
        label: assignee.username,
        email: assignee.email,
        id: assignee.id
      });
    }
  }, [assignee]);

  // Function's
  const getColor = (char) => {
    const charCode = char?.charCodeAt(0); // Get the character code
    const red = (charCode * 997) % 256;
    const green = (charCode * 977) % 256;
    const blue = (charCode * 967) % 256;
    const color = `rgb(${red}, ${green}, ${blue})`;
    return color;
  };

  const handleEnter = (event) => {
    if (event.key === 'Enter') {
      setAnchorEl(null);
    }
  };

  const getUserData = () => {
    if (getUserOptions) {
      let users = getUserOptions.map((data) => {
        let option = {
          label: data.username,
          email: data.email,
          id: data.id
        };
        return option;
      });
      return users;
    }
  };

  const handleClickUserAvatar = (event) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleCloseUserAvatar = () => {
    setAnchorEl(null);
  };

  // reusable component
  const availableAssignee = (data) => {
    return (
      <>
        <Avatar
          style={{
            cursor: 'pointer',
            height: '30px',
            width: '30px',
            backgroundColor: getColor(data?.charAt(0)),
            color: 'white'
          }}
          onClick={(e) => {
            handleClickUserAvatar(e);
            setInitialRender(true);
          }}
        >
          {data?.charAt(0)}
        </Avatar>
        {sideDrawer && <Typography marginLeft={2}>{data}</Typography>}
      </>
    );
  };

  const noAvailableAssignee = () => {
    return (
      <Box
        style={{
          background: 'rgba(0, 0, 0, 0%)',
          backgroundPosition: 'center center',
          border: '1px dashed rgba(0, 0, 0, 0.87)',
          fill: 'var(--color-icon)',
          alignItems: 'center',
          borderRadius: '50%',
          boxSizing: 'border-box',
          display: 'flex',
          justifyContent: 'center',
          height: '32px',
          width: '33px',
          cursor: 'pointer'
        }}
      >
        <PersonOutlinedIcon
          fontSize="small"
          onClick={(e) => {
            handleClickUserAvatar(e);
            setInitialRender(true);
          }}
        />
      </Box>
    );
  };

  const styledBox = (data) => {
    return (
      <Box
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          border: '1px solid #edeae9',
          borderRadius: '7px',
          cursor: 'pointer',
          padding: '4px 8px 4px 13px',
          '&:hover': {
            background: '#f0f0f0'
          }
        }}
      >
        {data ? (
          <>{availableAssignee(data)}</>
        ) : (
          <>
            {noAvailableAssignee()}
            {sideDrawer && <Typography marginLeft={2}>No Assignee</Typography>}
          </>
        )}
      </Box>
    );
  };

  // API
  async function fetchUsers(user) {
    try {
      let response = await Axios.post('/user/list', {
        query: { username: { $regex: user ? user : '' } },
        options: { limit: 5 }
      });
      let users = response.data.data.data;
      setGetUserOptions(users);
    } catch (error) {
      console.log('users', error);
    }
  }

  return (
    <>
      {newAssignee && (
        <>
          {tempAssinee ? (
            availableAssignee(tempAssinee)
          ) : (
            noAvailableAssignee()
          )}
        </>
      )}

      {assineeTask && (
        <>
          {assignee?.id === undefined ? (
            noAvailableAssignee()
          ) : (
            <>
              {CollaboratorsTask ? (
                <Box display="flex" alignItems="center">
                  <Tooltip arrow placement="top" title={assignee?.username}>
                    <Box>
                      {availableAssignee(assignee?.username)}
                    </Box>
                  </Tooltip>
                  <Tooltip arrow placement="top" title="Collaborators">
                    <AvatarGroup max={2}>
                      {collaborators?.map((data) => (
                        <Avatar
                          key={data.id} // Ensure unique key for each collaborator
                          style={{
                            cursor: 'pointer',
                            height: '30px',
                            width: '30px',
                            backgroundColor: getColor(data?.username?.charAt(0)),
                            color: 'white',
                            marginLeft: '2px'
                          }}
                        >
                          {data?.username?.charAt(0)}
                        </Avatar>
                      ))}
                    </AvatarGroup>
                  </Tooltip>
                </Box>
              ) : (
                <>
                  {assineeTask && (
                    <Tooltip arrow placement="top" title={assignee?.username}>
                      {availableAssignee(assignee?.username)}
                    </Tooltip>
                  )}
                </>
              )}
            </>
          )}
        </>
      )}

      {sideDrawer && (
        <>
          {assignee?.id === undefined ? (
            styledBox()
          ) : (
            <Tooltip arrow placement="top" title={assignee?.username}>
              {styledBox(assignee?.username)}
            </Tooltip>
          )}
        </>
      )}
{/*       <CustomPopover
      anchorEl={anchorEl}
      open={open}
      onClose={handleCloseUserAvatar}
      >
        <Autocomplete
          disablePortal
          id="combo-box-demo"
          options={getUserData()}
          getOptionLabel={(option) => option.label}
          value={selectedUser} // Controlled value
          onKeyDown={handleEnter}
          onChange={(e, user) => {
            e.stopPropagation();
            if (user?.id && newAssignee) {
              setAssigneeId(user?.id);
              setTempAssinee(user?.label);
              setSelectedUser(user); // Update state with selected user
            } else if (user?.id) {
              updatedAssigne({ assignee: user.id });
              setSelectedUser(user); // Update state with selected user
            }
          }}
          onInputChange={(event, newValue) => {
            fetchUsers(newValue);
          }}
          sx={{ width: 300 }}
          renderInput={(params) => (
            <TextField {...params} label="selectUsers" />
          )}
          clearOnEscape={false}
          clearOnBlur={false}
        />
      </CustomPopover> */}

      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleCloseUserAvatar}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: 'visible',
            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
            mt: 1.5,
            '& .MuiAvatar-root': {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1
            },
            '&::before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0
            }
          }
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Autocomplete
          disablePortal
          id="combo-box-demo"
          options={getUserData()}
          getOptionLabel={(option) => option.label}
          value={selectedUser} // Controlled value
          onKeyDown={handleEnter}
          onChange={(e, user) => {
            e.stopPropagation();
            if (user?.id && newAssignee) {
              setAssigneeId(user?.id);
              setTempAssinee(user?.label);
              setSelectedUser(user); // Update state with selected user
            } else if (user?.id) {
              updatedAssigne({ assignee: user.id });
              setSelectedUser(user); // Update state with selected user
            }
          }}
          onInputChange={(event, newValue) => {
            fetchUsers(newValue);
          }}
          sx={{ width: 300 }}
          renderInput={(params) => (
            <TextField {...params} label="selectUsers" />
          )}
          clearOnEscape={false}
          clearOnBlur={false}
        />
      </Menu>
    </>
  );
}
