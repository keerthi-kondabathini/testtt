import React, { useState } from 'react';
import { Box, Card, TextField, Grow, ClickAwayListener, Button } from '@mui/material';
import TaskComplete from '@mui/icons-material/CheckCircleOutline';
import { useDispatch, useSelector } from 'react-redux';
import { createTaskAsync } from 'src/slices/taskSlice';
import { selectProjectData } from 'src/slices/projectSlice';
import CustomDateField from './CustomDateField';

import PropTypes from 'prop-types';
import NewTaskUser from './NewTaskUser';

function NewTask({ show, sectionId, setAllowNewTask, setSectionTasks, setLoadingTasks }) {
  const dispatch = useDispatch();
  const { selectedProject } = useSelector(selectProjectData);
  const [newTask, setNewTask] = useState('');
  const [assigneeId, setAssigneeId] = useState('');
  const [dateValue, setDateValue] = useState('');


  const createNewTask = async() => {

    if (newTask.length > 0) {

      setLoadingTasks();

      const data = {
        name: newTask,
        section: sectionId,
        project: selectedProject.id,
        // start_date: new Date(),
        ...(assigneeId && { assignee: assigneeId }),
        ...(dateValue && { due_date: dateValue })
      };
      const response = await dispatch(createTaskAsync({ endPoint: 'project_tasks', data }));
      const task = response?.payload;

      setSectionTasks((prev) => ({
        ...prev,
        [sectionId]: [...prev[sectionId], task]
      }));

      setAllowNewTask();
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      createNewTask();
    }
  };

  return (
    <ClickAwayListener onClickAway={setAllowNewTask}>
      <Grow
        in={show}
        style={{ transformOrigin: '0 0 0' }}
        {...(show ? { timeout: 1000 } : {})}
      >
        <Box>
          <Card
            sx={{
              m: 2,
              p: 2,
              borderRadius: '10px',
              border: '1px solid rgba(0, 0, 0, 0.12)'
            }}
          >
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
                <TaskComplete sx={{ color: 'action.active', mr: 1, my: 0.5 }} />
                <TextField
                  id="input-with-sx"
                  placeholder="Enter a Task Name"
                  variant="standard"
                  onChange={(event) => setNewTask(event?.target?.value)}
                  onKeyPress={handleKeyPress}
                  InputProps={{
                    disableUnderline: true
                  }}
                  sx={{
                    '& .MuiInputBase-input': {
                      fontSize: '15px'
                    }
                  }}
                  autoFocus={true}
                />
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  marginTop: '8px'
                }}
              >
                  <NewTaskUser setAssigneeId={setAssigneeId}/>
                  <CustomDateField label={'date'} value={dateValue} setDateValue={setDateValue}/>
                  

              </Box>
              <Button
                variant="contained"
                color="primary"
                onClick={createNewTask}
                sx={{ marginTop: '8px' }}
                size='small'
              >
                Add Task
              </Button>
            </Box>
          </Card>
        </Box>
      </Grow>
    </ClickAwayListener>
  );
}

// Define PropTypes
NewTask.propTypes = {
  show: PropTypes.bool.isRequired,
  sectionId: PropTypes.string.isRequired,
  setAllowNewTask: PropTypes.func.isRequired,
  setSectionTasks: PropTypes.func.isRequired,
  setLoadingTasks: PropTypes.func.isRequired,
};

export default NewTask;