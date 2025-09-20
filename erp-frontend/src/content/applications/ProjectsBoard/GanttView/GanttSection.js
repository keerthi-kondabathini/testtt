import React, { useEffect, useState } from 'react';
import { ViewMode, Gantt } from 'gantt-task-react';
import { Box, Tooltip, Typography, Checkbox, Dialog, DialogTitle, DialogContent, DialogActions, Button,styled } from '@mui/material';
import AddTwoToneIcon from '@mui/icons-material/AddTwoTone';
import { useDispatch } from 'react-redux';
import { deleteTaskAsync, getOneTaskAsync, getTaskAsync, selectTaskData, updateTaskAsync, updateTaskManyAsync } from 'src/slices/taskSlice';
import { unwrapResult } from '@reduxjs/toolkit';
import 'gantt-task-react/dist/index.css';

import { cleanMessageLog } from 'src/slices/projectSlice';
import { useSelector } from 'react-redux';
import { start } from 'nprogress';
import NewTask from '../components/CustomComponent/NewTask';
import SideDrawer from '../components/CustomComponent/SideDrawer';
import DependencyManager from '../components/DependencyManager';
import { AdjustGanttTaskDates, adjustTaskDate, AdjustTaskDates } from '../components/CustomComponent/AdjustTaskDate';


// Utility function to transform project sections and tasks into Gantt chart format
const transformTasksToGanttFormat = async (filteredTasks) => {
  let ganttTasks = [];

  try {
    if (Array.isArray(filteredTasks)) {
      const adjustedTasks = AdjustTaskDates(filteredTasks);

    adjustedTasks.forEach(task => {
      const ganttTask = {
        id: task.id,
        name: task.name,
        start: task.start_date,
        end: task.due_date,
        progress: task.progress || 30,
        dependencies: task.dependencies || '',
      };

        ganttTasks.push(ganttTask);
      });
    } else {
      console.warn('Response is not an array:', filteredTasks);
    }
  } catch (error) {
    console.error("Failed to fetch tasks:", error);
  }

  return ganttTasks;
};

const GanttComponent = ({ section }) => {
  const [view, setView] = useState(ViewMode.Day);
  const {tasks} = useSelector(selectTaskData);
  const [FinalTasks, setTasks] = useState(null); // Use an object to store tasks for each section
  const [isChecked, setIsChecked] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [onlySection, setOnlySection] = useState(false);
  const [allownewTask, setAllowNewTask] = useState({ top: false, bottom: false })
  const [allowSideDrawer, setAllowSideDrawer] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAndTransformTasks = async () => {
      let filteredTasks = tasks?.filter(
        (task) => task?.section === section.id 
      );
        const transformedSectionTasks = await transformTasksToGanttFormat(filteredTasks);
        setTasks(transformedSectionTasks);
    };

    fetchAndTransformTasks();
  }, [tasks]);

  const handleAddTask = (sectionId) => {
    // Implementation for adding a task goes here
  };

  const ButtonAdd = styled(Button)(
    ({ theme }) => `
        background-color: ${theme.colors.alpha.black[10]};
        padding: ${theme.spacing(1)};
    `
  );
  const handleTaskChange = (task) => {
    try {
      const adjustedTask = adjustTaskDate(task,FinalTasks);
      const changedTasks  = FinalTasks.map((t) => (t.id === task.id ? adjustedTask : t));
      setTasks(changedTasks);
      const transformedSectionTasks = AdjustGanttTaskDates(changedTasks);
      setTasks(transformedSectionTasks);
      const data = [];
      for(const t of transformedSectionTasks) {
        data.push({
          due_date: t.end,
          start_date: t.start,
          id: t.id
        });
      }
      const payload = {
        endPoint: 'project_tasks',
        data: {data: data}
      }
      console.log(payload, "payload.data");
      dispatch(updateTaskManyAsync(payload));
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const handleTaskDelete = (task) => {
    const conf = window.confirm("Are you sure about " + task.name + " ?");
    if (conf) {
      setTasks(FinalTasks.filter((t) => t.id !== task.id));
      // dispatch(deleteTaskAsync({ endPoint: 'project_tasks', id: task.id }));
    }
    return conf;
  };

  const handleProgressChange = (task) => {
    try {
      setTasks(FinalTasks.map((t) => (t.id === task.id ? task : t)));
      const payload = {
        endPoint: 'project_tasks',
        data: {
          progress: task.progress
        },
        id: task.id
      };
      dispatch(updateTaskAsync(payload));
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const assignTask = (task)=>{
    dispatch(getOneTaskAsync(task.id));
    cleanMessageLog();
    setAllowSideDrawer(true);
    // menuOpen(false);
  }
  const handelTaskClick = (task) => {
    showDependencyManager(task);
  };



  const showDependencyManager = (task) => {
    setModalContent(
      <DependencyManager
        task={task}
        onUpdate={(updatedTask) => {
          updateTaskData(updatedTask);
          closeModal();
        }}
      />
    );
    openModal();
  };

  const updateTaskData = (updatedTask) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
    console.log(updatedTask.dependencies, "updatedTask.dependencies");
    const payload = {
      endPoint: 'project_tasks',
      data: {
        dependencies: updatedTask.dependencies|| []
      },
      id: updatedTask.id
    };
    console.log(payload.data, "payload.data");
    dispatch(updateTaskAsync(payload));
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setModalContent(null);
    setIsModalOpen(false);
  };

  // let columnWidth = 60;
  // if (view === ViewMode.Month) {
  //   columnWidth = 300;
  // } else if (view === ViewMode.Week) {
  //   columnWidth = 250;
  // }

  return (
    <Box key={section.id}>
      <Box pt={2} display="flex" alignItems="center">
        <Typography variant="h6">{section.name}</Typography>
        <Box mx={2}>
        <Tooltip placement="top" arrow title={'Add new task'}>
          <ButtonAdd
            size="small"
            color="secondary"
            onClick={() => {
              setAllowNewTask((prev) => ({ ...prev, top: true }))
            }}
          >
            <AddTwoToneIcon fontSize="small" />
          </ButtonAdd>
        </Tooltip>
        </Box>
      </Box>

      {allownewTask.top && (
        <NewTask
          show={allownewTask.top}
          sectionId={section.id}
          setAllowNewTask={() => {
            setAllowNewTask((prev) => ({ ...prev, top: false }));
            setOnlySection(true);
          }}
        />
      )}

        {FinalTasks?.length > 0 ? (
          <>
          <Checkbox checked={isChecked} onChange={() => setIsChecked(!isChecked)} />
          <label>Show tasks </label>


          <Gantt
          tasks={FinalTasks}
          // viewMode={view}
          onDateChange={handleTaskChange}
          onDelete={handleTaskDelete}
          onDoubleClick={assignTask}
          onProgressChange={handleProgressChange}
          listCellWidth={isChecked ? "100px" : ""}
        />


        {/* <Dialog open={isModalOpen} onClose={closeModal} maxWidth="md" fullWidth >
        <DialogTitle>Manage Dependencies</DialogTitle>
        <DialogContent>
          {modalContent}
        </DialogContent>
        <DialogActions>
          <Button onClick={closeModal} color="primary">Close</Button>
        </DialogActions>
      </Dialog> */}

        <SideDrawer
        open={allowSideDrawer}
        sectionId={section.id}
        onClose={() => setAllowSideDrawer(false)}
      />
        </>
      ) : (
        <Typography>No tasks available for this section</Typography>
      )
        }
    </Box>
  );
};

export default GanttComponent;
