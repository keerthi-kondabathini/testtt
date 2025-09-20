import { Box, CircularProgress, Drawer, Grid, TextField, Typography } from '@mui/material';
import { makeStyles, styled } from '@mui/styles';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import UserSelect from './UserSelect';
import Date from './Date';
import Priority from './Priority';
import Editor from './Description';
import Comment from './Comment';
import Collaborators from './Collabrators';
import TaskHeader from './TaskHeader';
import SubTaskCreate from './SubTaskCreate';
import { useSelector } from 'react-redux';
import TaskName from './TaskName';
import { useDispatch } from 'react-redux';
import SubTaskRead from './SubTaskRead';
import { updateTaskAsync,selectTaskData } from 'src/slices/taskSlice';
import DependencyManager from '../DependencyManager';


const useStyles = makeStyles((theme) => ({
    query: {
        [theme.breakpoints.up("xs")]: {
            width: "400px"
        },
        [theme.breakpoints.up("sm")]: {
            width: "600px"
        },
        [theme.breakpoints.up("md")]: {
            width: "600px"
        },
        [theme.breakpoints.up("lg")]: {
            width: "679px"
        },
        [theme.breakpoints.up('xl')]: {
            width: '679px',
        },
    }
}));

function SideDrawer({ open, onClose, sectionId }) {
    const classes = useStyles();
    const { t } = useTranslation();
    let dispatch = useDispatch()
    const { selectedTask } = useSelector(selectTaskData)
    //dispatch
    function updateTaskByID(update) {
        dispatch(updateTaskAsync({ endPoint: "project_tasks", data: update, id: selectedTask?.id }));
    }

    return (
        <Drawer
            open={open}
            onClose={onClose}
            anchor='right'
        >
            <TaskHeader />
            { Object.keys(selectedTask).length>0 ?
                <Box className={classes.query}>
                <Box style={{ padding: '26px 27px' }}>
                    <TaskName name={selectedTask?.name} updateName={updateTaskByID} />
                    <Box style={{ margin: "15px 15px" }}>
                        <Grid container spacing={2} alignItems="center" justifyContent="center">
                            <Grid item sm={4} md={4} lg={4} xl={4}>
                                <Typography >{t("Assignee")}</Typography>
                            </Grid>
                            <Grid item sm={8} md={8} lg={8} xl={8}>
                                <UserSelect sideDrawer={true} updatedAssigne={updateTaskByID} assignee={selectedTask?.assignee} />
                            </Grid>

                            <Grid item sm={4} md={4} lg={4} xl={4}>
                                <Typography >{t("Due date")}</Typography>
                            </Grid>
                            <Grid item sm={8} md={8} lg={8} xl={8}>
                                <Date sideDrawer={true} updateDate={updateTaskByID} taskDate={selectedTask?.due_date} />
                            </Grid>

                            <Grid item sm={4} md={4} lg={4} xl={4}>
                                <Typography >{t("Fields")}</Typography>
                            </Grid>
                            <Grid item sm={8} md={8} lg={8} xl={8}>
                                <Priority updatePriority={updateTaskByID} priorityValue={selectedTask?.priority?._id} />
                            </Grid>
                            <Grid item sm={4} md={4} lg={4} xl={4}>
                                <Typography >{t("Dependencies")}</Typography>
                            </Grid>
                            <Grid item sm={8} md={8} lg={8} xl={8}>
                                <DependencyManager task={selectedTask} onUpdate={updateTaskByID} dependency={selectedTask?.dependencies} />
                            </Grid>
                            <Grid item xs={12} md={12} lg={12} xl={12}>
                                <Typography>{t("Description")}</Typography>
                            </Grid>
                            <Grid item xs={12} md={12} lg={12} xl={12}>
                                <Editor description={selectedTask?.description} updateDescription={updateTaskByID} />
                            </Grid>
                        </Grid>
                    </Box>
                </Box>

                {selectedTask?.sub_tasks?.map((data, index) => (
                    <React.Fragment key={data.id}>
                        {data.name && (
                            <SubTaskRead name={data?.name} ind={data?.id} assignee={data?.assignee} due_date={data?.due_date} />
                        )}
                    </React.Fragment>
                ))}
                <SubTaskCreate sectionId={sectionId} />

                <Box style={{
                    padding: '26px 27px',
                    position: 'sticky',
                    bottom: 0,
                    opacity: 1,
                    zIndex: "1000",
                    background: "#f9f8f8",
                    marginTop: "3px"
                }}>
                    <Box style={{ margin: "15px 15px" }}>
                        <Grid container spacing={2} alignItems="center" justifyContent="center">
                            <Grid item xs={12} md={12} lg={12} xl={12}>
                                <Comment updateComment={updateTaskByID} />
                            </Grid>
                            <Grid item sm={2} md={2} lg={2} xl={2} >
                                <Typography align="right">{t("Collaborators")}</Typography>
                            </Grid>
                            <Grid item sm={8} md={8} lg={8} xl={8} display={"flex"} style={{ marginLeft: "4px" }}>
                                <UserSelect CollaboratorsTask={true} assineeTask={true} updatedAssigne={updateTaskByID} collaborators={selectedTask?.collaborators} assignee={selectedTask?.assignee} />
                                <Collaborators updateCollabrators={updateTaskByID} />
                            </Grid>
                        </Grid>
                    </Box>
                </Box >
            </Box >:
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100vh',
                }}
            >
                <CircularProgress />
            </Box>
            }
        </Drawer >
    );
}

export default SideDrawer;