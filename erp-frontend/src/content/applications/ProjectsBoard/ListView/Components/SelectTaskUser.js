import { Autocomplete, Avatar, Box, InputAdornment, Menu, MenuItem, Stack, TextField, Tooltip } from '@mui/material';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import React, { useCallback, useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { useSelector } from 'react-redux';
import { selectProjectData } from 'src/slices/projectSlice';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { updateTaskAsync } from 'src/slices/taskSlice';

import PropTypes from 'prop-types';

const getColor = (char) => {
    const charCode = char?.charCodeAt(0); // Get the character code
    const red = (charCode * 997) % 256;
    const green = (charCode * 977) % 256;
    const blue = (charCode * 967) % 256;
    const color = `rgb(${red}, ${green}, ${blue})`;
    return color;
};

const SelectTaskUser = ({ task }) => {
    const { t } = useTranslation();
    const { selectedProject } = useSelector(selectProjectData);

    const employees = selectedProject.team;

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    const dispatch = useDispatch();

    const handleChange = (newValue) => {
        setSelectedEmployee(newValue.id);
    }


    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleKeyDown = useCallback(
        async (event) => {
            if (event.key === 'Enter' && selectedEmployee) {
                const data = {
                    ...(selectedEmployee && { assignee: selectedEmployee }),
                };
                await dispatch(updateTaskAsync({ endPoint: "project_tasks", data: data, id: task.id }));
                handleClose();
            }
        },
        [dispatch, selectedEmployee]
    );

    return (
        <Stack justifyContent={'flex-start'} alignItems={'center'}>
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
                    height: '25px',
                    width: '25px',
                    cursor: 'pointer'
                }}
                sx={{ marginLeft: 1 }}
                onClick={handleClick}
            >
                <Tooltip arrow placement="top" title={t('Select task assignee')} >
                    <PersonOutlinedIcon style={{ height: "14px", width: "1rem" }} />
                </Tooltip>
            </Box>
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
                        onKeyDown={(event) => handleKeyDown(event)}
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


SelectTaskUser.displayName = 'SectionRow';

SelectTaskUser.propTypes = {
    task: PropTypes.object.isRequired
};


export default SelectTaskUser;