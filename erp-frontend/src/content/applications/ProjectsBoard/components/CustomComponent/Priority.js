import React, { useEffect, useState } from 'react';
import ArrowDropDownCircleOutlinedIcon from '@mui/icons-material/ArrowDropDownCircleOutlined';
import { Box, Typography, styled, FormControl, Chip, Select, MenuItem } from '@mui/material';
import { Axios } from '../../../../../services/axios';

const StyledSideBox = styled(Box)(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    border: "1px solid #edeae9",
    borderRadius: "7px",
    padding: "0px 0px 0px 13px",
    height: "45px",
}));

const StyledFormControl = styled(FormControl)(({ theme }) => ({
    border: "1px solid #edeae9",
    height: "45px",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "0 7px 7px 0",
    marginLeft: "100px",
    width: "55%",
    '&:hover': {
        background: "#f0f0f0",
    },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
    width: "100%", // Ensure the select takes full width
    "& .MuiSelect-select": {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between", // Space between value and icon
        paddingRight: theme.spacing(4), // Adjust padding to account for icon
    },
    "& .MuiOutlinedInput-notchedOutline": {
        border: "none",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
        border: "none",
    },
    "& .MuiSelect-icon": {
        right: theme.spacing(1), // Position the icon to the end
    },
}));

function getColorByPriority(priority) {
    switch (priority) {
        case 'High':
            return 'red';
        case 'Low':
            return 'green';
        case 'Medium':
            return 'orange';
        case 'Urgent':
            return 'purple';
        case 'Normal':
            return '#004a77'
    }
}

function Priority({ updatePriority, priorityValue }) {
    const [priorityList, setPriorityList] = useState([]);
    console.log(priorityValue)
    const [selectedPriority, setSelectedPriority] = useState(priorityValue);

    async function taskPriority() {
        try {
            let { data } = await Axios.post('/task_priority/list');
            if (data.status === 'SUCCESS') {
                setPriorityList(data.data.data);
            }
        } catch (error) {
            console.log(error);
        }
    }
    function handleSelectedValue(event) {
        if (event.target.value) {
            setSelectedPriority(event?.target?.value);
            updatePriority({ priority: event?.target?.value })
        }

    }

    useEffect(() => {
        taskPriority();
    }, []);

    return (
        <StyledSideBox>
            <Box display={"flex"} alignItems="center">
                <ArrowDropDownCircleOutlinedIcon fontSize="small" />
                <Typography style={{ marginLeft: "3px" }}>Priority</Typography>
            </Box>
            <StyledFormControl>
                <StyledSelect
                    labelId="priority-select-label"
                    id="priority-select"
                    value={selectedPriority}
                    onChange={handleSelectedValue}
                >
                    {priorityList.map((priority, id) => (
                        <MenuItem key={id} value={priority.id}>
                            <Chip
                                label={priority?.name}
                                style={{
                                    backgroundColor: getColorByPriority(priority?.name),
                                    height: '30px',
                                    width: '80px',
                                    color: 'white',
                                    cursor: "pointer"
                                }}
                            >
                                {' '}
                            </Chip>
                        </MenuItem>
                    ))}
                </StyledSelect>
            </StyledFormControl>
        </StyledSideBox>
    );
}

export default Priority;
