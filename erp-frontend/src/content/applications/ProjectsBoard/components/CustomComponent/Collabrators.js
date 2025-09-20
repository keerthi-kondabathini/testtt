import React, { useEffect, useState, useCallback } from 'react';
import { Menu, IconButton, Tooltip, Checkbox, TextField, Autocomplete, Box } from '@mui/material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import AddIcon from '@mui/icons-material/Add';

import { Axios } from '../../../../../services/axios';
import UserSelect from './UserSelect';

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

const Collaborators = ({ updateCollabrators }) => {
    const [userOptions, setUserOptions] = useState([]);
    const [initialRender, setInitialRender] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const [collaborators, setCollaborators] = useState(new Set());
    const [selectedValue, setSelectedValue] = useState([]);
    const open = Boolean(anchorEl);

    const fetchUsers = useCallback(async (user = '') => {
        try {
            const response = await Axios.post('/user/list', {
                query: { username: { $regex: user } },
                options: { limit: 5 },
            });
            const users = response?.data?.data?.data;
            setUserOptions(users);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    }, []);

    useEffect(() => {
        if (initialRender) {
            fetchUsers();
        }
    }, [initialRender, fetchUsers]);

    const getUserData = useCallback(() => {
        return userOptions.map((user) => ({
            label: user.username,
            email: user.email,
            id: user.id,
        }));
    }, [userOptions]);

    const handleUserAvatarClick = (event) => {
        setAnchorEl(event.currentTarget);
        setInitialRender(true);
    };

    const handleUserAvatarClose = () => {
        setAnchorEl(null);
        if (collaborators.size > 0) {
            updateCollabrators({ collaborators: Array.from(collaborators) });
            setCollaborators(new Set());
        }
    };

    const handleCollaboratorChange = (event, selectedUsers) => {
        const uniqueCollaborators = new Set(collaborators);
        selectedUsers.forEach((user) => uniqueCollaborators.add(user.id));
        setCollaborators(uniqueCollaborators);
        setSelectedValue(selectedUsers);
    };

    return (
        <>
            <Box style={{ display: "flex" }}>
                <UserSelect />
                <IconButton
                    onClick={handleUserAvatarClick}
                    size="small"
                    aria-controls={open ? 'account-menu' : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? 'true' : undefined}
                >
                    <Tooltip arrow placement="top" title="Add Collaborators">
                        <AddIcon style={{ cursor: 'pointer' }} />
                    </Tooltip>
                </IconButton>
            </Box>
            <Menu
                anchorEl={anchorEl}
                id="account-menu"
                open={open}
                onClose={handleUserAvatarClose}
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
                            mr: 1,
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
                            zIndex: 0,
                        },
                    },
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                <Autocomplete
                    multiple
                    id="checkboxes-tags-demo"
                    options={getUserData()}
                    disableCloseOnSelect
                    getOptionLabel={(option) => option.label}
                    onChange={handleCollaboratorChange}
                    value={selectedValue}
                    renderOption={(props, option, { selected }) => (
                        <li {...props}>
                            <Checkbox
                                icon={icon}
                                checkedIcon={checkedIcon}
                                style={{ marginRight: 8 }}
                                checked={selectedValue.some((item) => item.id === option.id)}
                            />
                            {option.label}
                        </li>
                    )}
                    onInputChange={(event, newValue) => {
                        fetchUsers(newValue);
                    }}
                    style={{ width: 500 }}
                    renderInput={(params) => (
                        <TextField {...params} label="Add Collaborators" placeholder="Favorites" />
                    )}
                />
            </Menu>
        </>
    );
};

export default Collaborators;