import React, { useState } from 'react'
import { IconButton, Box, Stack, Typography } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useDispatch } from 'react-redux';
import { styled } from '@mui/material/styles'


import Date from "./Date"
import TaskComplete from './TaskComplete';
import UserSelect from './UserSelect';
import { updateTaskAsync, getOneTaskAsync } from 'src/slices/taskSlice';


function SubTaskRead({ name, assignee, ind, due_date }) {
    let dispatch = useDispatch()
    const StyledSideBox = styled(Box)(({ theme }) => ({
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        position: "relative",
        borderRadius: "7px",
        marginBottom: '2px',
        cursor: "pointer",
        padding: "0px 8px 0px 13px",
        '&:hover': {
            background: "#f0f0f0",
        },
        '&::before, &::after': {
            content: '""',
            position: "absolute",
            left: "4%",
            right: "4%",
            borderTop: "1px solid #edeae9",
        },
        '&::before': {
            top: 0,
        },
        '&::after': {
            bottom: 0,
        }
    }));


    //dispatch
    function assignTask(ind) {
        dispatch(getOneTaskAsync(ind));
    }

    function updateTaskByID(update) {
        dispatch(updateTaskAsync({ endPoint: "project_tasks", data: update, id: ind }));
    }

    return (
        <>
            <StyledSideBox
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                    marginBottom: '2px'
                }}
            >
                <IconButton>
                    <TaskComplete />
                </IconButton>
                <Typography variant="h5">{name}</Typography>
                <Box component="div" style={{ flex: 1 }}></Box>
                <Stack direction="row" alignItems="center">
                    <IconButton>
                        <UserSelect
                            assineeTask={true}
                            updatedAssigne={updateTaskByID}
                            assignee={assignee} />

                    </IconButton>
                    <IconButton>
                        <Date
                            taskDate={due_date}
                            updateDate={updateTaskByID}
                        />

                    </IconButton>
                    <IconButton onClick={() => assignTask(ind)}>
                        <NavigateNextIcon />
                    </IconButton>
                </Stack>
            </StyledSideBox>
        </>
    )
}

export default SubTaskRead