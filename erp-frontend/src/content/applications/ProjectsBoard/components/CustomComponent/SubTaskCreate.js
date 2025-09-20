import React, { useState } from 'react'
import { Button, TextField, IconButton, Box, Stack, Typography, ClickAwayListener } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';

import Date from "./Date"
import TaskComplete from './TaskComplete';
import { selectTaskData, createTaskAsync } from 'src/slices/taskSlice';
import { cleanMessageLog, selectProjectData } from 'src/slices/projectSlice';
import UserSelect from './UserSelect';

function SubTaskCreate({ sectionId }) {
    const { selectedProject } = useSelector(selectProjectData);
    const { selectedTask } = useSelector(selectTaskData)
    let dispatch = useDispatch();
    const [assigneeId, setAssigneeId] = useState("");
    const [dateValue, setDateValue] = useState("");
    const [addSubTasks, setAddSubTasks] = useState(false);
    const [newSubTask, setNewSubTask] = useState(null);
  
    //dispatch    
    function handleKeySubTask() {
        if (newSubTask != null) {
            let data = {
                name: newSubTask,
                section: sectionId,
                project: selectedProject.id,
                is_sub_task: true,
                parentTask: selectedTask.id
            };
            if (assigneeId) {
                data.assignee = assigneeId;
            }
            if (dateValue) {
                data.due_date = dateValue;
            }
            dispatch(createTaskAsync({ endPoint: "project_tasks", data: data }));
            cleanMessageLog();
            setAddSubTasks(false)
            setNewSubTask(null);
        }
    }
    return (
        <>
            {addSubTasks && (
                <ClickAwayListener onClickAway={() => setAddSubTasks((prev) => !prev)}>
                    <TextField
                        autoFocus
                        value={newSubTask}
                        onChange={(event) => setNewSubTask(event.target.value)}
                        onMouseLeave={handleKeySubTask}
                        fullWidth
                        style={{ marginTop: '9px', color: 'black', caretColor: 'black' }}
                        InputProps={{
                            startAdornment: <TaskComplete />,
                            endAdornment: (
                                <>
                                    <Stack direction="row" alignItems="center">
                                        <IconButton>
                                            <UserSelect newAssignee={true} setAssigneeId={setAssigneeId} />
                                        </IconButton>
                                        <IconButton>
                                            <Date newDate={true} setDateValue={setDateValue} />
                                        </IconButton>
                                        <IconButton >
                                            <NavigateNextIcon />
                                        </IconButton>
                                    </Stack>
                                </>
                            )
                        }}
                    />
                </ClickAwayListener>
            )}
            <Button
                variant="contained"
                color="primary"
                style={{ marginTop: '20px', marginLeft: "26px" }}
                onClick={() => {
                    setAddSubTasks((prev) => !prev);
                }}
            >
                +Add SubTasks
            </Button>
        </>
    )
}

export default SubTaskCreate