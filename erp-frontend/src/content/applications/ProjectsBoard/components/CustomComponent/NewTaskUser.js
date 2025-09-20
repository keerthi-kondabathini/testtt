import { Autocomplete, Avatar, Box, InputAdornment, Menu, MenuItem, Stack, TextField } from '@mui/material';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import React, { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { useSelector } from 'react-redux';
import { selectProjectData } from 'src/slices/projectSlice';
import PropTypes from 'prop-types';

const getColor = (char) => {
    const charCode = char?.charCodeAt(0); // Get the character code
    const red = (charCode * 997) % 256;
    const green = (charCode * 977) % 256;
    const blue = (charCode * 967) % 256;
    const color = `rgb(${red}, ${green}, ${blue})`;
    return color;
};

const NewTaskUser = ({ setAssigneeId }) => {
    const { selectedProject } = useSelector(selectProjectData);

    const employees = selectedProject.team;

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    const handleChange = (newValue) => {
        setSelectedEmployee(newValue);
        setAssigneeId(newValue.id);
    }


    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <Stack>
            {
                selectedEmployee ? <Box>
                    <Avatar
                        style={{
                            cursor: 'pointer',
                            height: '30px',
                            width: '30px',
                            backgroundColor: getColor(selectedEmployee?.username?.charAt(0)),
                            color: 'white',
                            marginLeft: '2px'
                        }}
                    >
                        {selectedEmployee?.username?.charAt(0)}
                    </Avatar>
                </Box> : <Box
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
                    sx={{ marginLeft: 1 }}
                    onClick={handleClick}
                >
                    <PersonOutlinedIcon style={{ height: "16px", width: "1rem" }} />
                </Box>
            }


            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                PaperProps={{
                    sx: { minWidth: '300px' },
                }}
            >
                <MenuItem>
                    <Autocomplete
                        options={employees}
                        getOptionLabel={(option) => option.name}
                        fullWidth
                        onChange={(event, newValue) => {
                            handleChange(newValue);
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Search Employee"
                                value={selectedEmployee?.name || ''}
                                InputProps={{
                                    ...params.InputProps,
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        )}
                    />
                </MenuItem>
            </Menu>
        </Stack>
    )
}

NewTaskUser.propTypes = {

    setAssigneeId: PropTypes.func.isRequired,
  };
  

export default NewTaskUser;