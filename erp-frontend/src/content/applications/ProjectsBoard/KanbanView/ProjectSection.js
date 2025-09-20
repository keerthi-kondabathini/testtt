import { useCallback, useEffect, useState } from 'react';
import { Droppable, Draggable, DragDropContext } from 'react-beautiful-dnd';
import Skeleton from '@mui/material/Skeleton';
import {
  Box,
  Button,
  Tooltip,
  Card,
  TextField,
  Typography,
  styled,
  Collapse,
  CardActionArea,
  Avatar,
  CardContent
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import Task from '../Task';
import { useTranslation } from 'react-i18next';
import AddTwoToneIcon from '@mui/icons-material/AddTwoTone';
import NewTask from '../components/CustomComponent/NewTask';
import { selectTaskData, updateTaskAsync } from 'src/slices/taskSlice';
import { createSectionAsync, selectSectionData } from 'src/slices/sectionSlice';
import CustomSkeliton from '../components/CustomComponent/CustomSkeliton';
import { toast } from 'react-toastify';
import { selectProjectData } from 'src/slices/projectSlice';
import SectionHeader from './Components/SectionHeader';

//theme
const TasksWrapper = styled(Box)(
  ({ theme }) => `
    display: flex;
    overflow-y: hidden;
    overflow-x: auto;
    flex-direction: row;
`
);

const ListColumnWrapper = styled(Card)(
  ({ theme }) => `
    width: 340px;
    min-width: 340px;
    margin-right: ${theme.spacing(3)};
    border-top-width: 8px;
    border-top-style: solid;
`
);

const ButtonAdd = styled(Button)(
  ({ theme }) => `
    background-color: ${theme.colors.alpha.black[10]};
    padding: ${theme.spacing(1)};
`
);

const CardAddAction = styled(Card)(
  ({ theme }) => `
    border: ${theme.colors.primary.main} dashed 1px;
    height: 53px;
    flex: 1;
    min-width: 169px;
    color: ${theme.colors.primary.main};
    transition: ${theme.transitions.create(['all'])};
    
    .MuiCardActionArea-root {
      height: 100%;
      justify-content: center;
      align-items: center;
      display: flex;
    }
    .MuiTouchRipple-root {
      opacity: .2;
    }
    
    &:hover {
      border-color: ${theme.colors.alpha.black[70]};
    }
`
);

const AvatarAddWrapper = styled(Avatar)(
  ({ theme }) => `
    background: ${theme.colors.alpha.black[5]};
    color: ${theme.colors.primary.main};
    width: ${theme.spacing(6)};
    height: ${theme.spacing(6)};
`
);

const ProjectSection = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { selectedProject } = useSelector(selectProjectData);
  const { tasks } = useSelector(selectTaskData);
  const {
    sections,
    status: { getSection, createSection }
  } = useSelector(selectSectionData);
  const [sectionTasks, setSectionTasks] = useState([]);
  const [allowNewTask, setAllowNewTask] = useState({});
  const [showActionField, setShowActionField] = useState(false);
  const [sectionName, setSectionName] = useState('');
  const [loadingTasks, setLoadingTasks] = useState({});

  const handleKeyDown = useCallback(
    async (event) => {
      if (event.key === 'Enter' && sectionName?.length > 1) {
        setShowActionField(false);
        let data = { name: sectionName, project: selectedProject.id };
        await dispatch(
          createSectionAsync({ endPoint: 'project_section', data })
        );
        setSectionName('');
      }
    },
    [dispatch, sectionName, selectedProject]
  );

  const updateDrag = useCallback(
    async (draggableId, sourceId, destinationId) => {
      setSectionTasks((prevSectionTasks) => {
        const sourceTasks = [...prevSectionTasks[sourceId]];
        const destinationTasks = [...prevSectionTasks[destinationId]];

        const taskIndex = sourceTasks.findIndex(
          (task) => task.id === draggableId
        );
        if (taskIndex !== -1) {
          const taskToMove = { ...sourceTasks[taskIndex] };
          taskToMove.section = destinationId;
          sourceTasks.splice(taskIndex, 1);
          destinationTasks.push(taskToMove);
        }

        return {
          ...prevSectionTasks,
          [sourceId]: sourceTasks,
          [destinationId]: destinationTasks
        };
      });

      let payload = {
        endPoint: 'project_tasks',
        data: { section: destinationId },
        id: draggableId
      };
      await dispatch(updateTaskAsync(payload));
    },
    [dispatch]
  );

  const handleDragEnd = useCallback(
    async ({ source, destination, draggableId }) => {
      try {
        if (!destination) return;
        if (source.droppableId === destination.droppableId) return;
        await updateDrag(
          draggableId,
          source.droppableId,
          destination.droppableId
        );
      } catch (err) {
        console.error(err);
        toast.error('There was an error, try again later');
      }
    },
    [updateDrag]
  );

  useEffect(() => {
    if (tasks && sections) {
      const map = sections.reduce((acc, section) => {
        acc[section.id] = tasks.filter(
          (task) => task.section === section.id && !task.is_sub_task
        );
        return acc;
      }, {});
      setSectionTasks(map);
    }
  }, [tasks, sections]);

  const handleAddTaskClick = (sectionId, position) => {
    setAllowNewTask((prev) => ({
      ...prev,
      [sectionId]: { ...prev[sectionId], [position]: true }
    }));

    // Set the loading state to true
    setLoadingTasks((prev) => ({
      ...prev,
      [sectionId]: { loading: false, [position]: false }
    }));
  };

  const handleCloseNewTask = (sectionId, position) => {
    setAllowNewTask((prev) => ({
      ...prev,
      [sectionId]: { ...prev[sectionId], [position]: false }
    }));

    // Set the loading state to false
    setLoadingTasks((prev) => ({
      ...prev,
      [sectionId]: { loading: false, [position]: false }
    }));
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <TasksWrapper>
        {sections?.length > 0 &&
          Object.keys(sectionTasks).length > 0 &&
          sections?.map((section) => (
            <ListColumnWrapper key={section.id} sx={{ borderColor: '#57CA22' }}>
              <SectionHeader section={section} sectionTasks={sectionTasks} />

              <Box px={2} pt={2}>
                <Tooltip placement="top" arrow title={t('Add new task')}>
                  <ButtonAdd
                    size="small"
                    color="secondary"
                    fullWidth
                    onClick={() => handleAddTaskClick(section.id, 'top')}
                  >
                    <AddTwoToneIcon fontSize="small" />
                  </ButtonAdd>
                </Tooltip>
              </Box>

              {allowNewTask[section.id]?.top &&
                !loadingTasks[section.id]?.loading && (
                  <NewTask
                    show={allowNewTask[section.id]?.top || false}
                    sectionId={section.id}
                    setSectionTasks={setSectionTasks}
                    setLoadingTasks={() =>
                      setLoadingTasks((prev) => ({
                        ...prev,
                        [section.id]: { loading: true, top: true }
                      }))
                    }
                    setAllowNewTask={() =>
                      handleCloseNewTask(section.id, 'top')
                    }
                  />
                )}

              {loadingTasks[section.id]?.loading &&
                loadingTasks[section.id]?.top && (
                  <Box px={2} pt={2}>
                    <Skeleton variant="rectangular" height={118} />
                  </Box>
                )}

              <Droppable droppableId={section.id}>
                {(provided) => (
                  <Box ref={provided.innerRef} {...provided.droppableProps}>
                    {sectionTasks[section.id]?.length === 0 ? (
                      <Box p={4} textAlign="center">
                        <Typography variant="subtitle2">
                          {t('Drag tasks here to assign them to this board')}
                        </Typography>
                      </Box>
                    ) : (
                      <>
                        {sectionTasks[section.id]?.map((task, taskIndex) => (
                          <Draggable
                            draggableId={task.id}
                            key={task.id}
                            index={taskIndex}
                          >
                            {(provided, snapshot) => (
                              <Collapse in={true} timeout={500}>
                                <Box
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  sx={{
                                    minHeight: 200,
                                    ...provided.draggableProps.style
                                  }}
                                >
                                  <Task
                                    dragging={snapshot.isDragging}
                                    task={task}
                                    sectionId={section.id}
                                    taskIndex={taskIndex}
                                  />
                                </Box>
                              </Collapse>
                            )}
                          </Draggable>
                        ))}
                      </>
                    )}
                    {provided.placeholder}
                  </Box>
                )}
              </Droppable>

              {allowNewTask[section.id]?.bottom &&
                !loadingTasks[section.id]?.loading && (
                  <NewTask
                    show={allowNewTask[section.id]?.bottom || false}
                    sectionId={section.id}
                    setSectionTasks={setSectionTasks}
                    setLoadingTasks={() =>
                      setLoadingTasks((prev) => ({
                        ...prev,
                        [section.id]: { loading: true, bottom: true }
                      }))
                    }
                    setAllowNewTask={() =>
                      handleCloseNewTask(section.id, 'bottom')
                    }
                  />
                )}
              {loadingTasks[section.id]?.loading &&
                loadingTasks[section.id]?.bottom && (
                  <Box px={2} pt={2}>
                    <Skeleton variant="rectangular" height={118} />
                  </Box>
                )}

              {sectionTasks?.[section.id]?.length > 0 && (
                <Box px={2} pb={2}>
                  <Tooltip placement="top" arrow title={t('Add new task')}>
                    <ButtonAdd
                      size="small"
                      color="secondary"
                      fullWidth
                      onClick={() => handleAddTaskClick(section.id, 'bottom')}
                    >
                      <AddTwoToneIcon fontSize="small" />
                    </ButtonAdd>
                  </Tooltip>
                </Box>
              )}
            </ListColumnWrapper>
          ))}
        {createSection && <CustomSkeliton allowSection={true} />}
        {showActionField ? (
          <TextField
            fullWidth
            style={{ minWidth: '169px' }}
            onChange={(e) => setSectionName(e.target.value)}
            value={sectionName}
            onKeyDown={handleKeyDown}
            autoFocus
            onBlur={() => setShowActionField(false)}
          />
        ) : (
          !getSection && (
            <Tooltip arrow title={t('Add a new project panel')}>
              <CardAddAction onClick={() => setShowActionField(true)}>
                <CardActionArea sx={{ px: 1 }}>
                  <CardContent>
                    <AvatarAddWrapper>
                      <AddTwoToneIcon fontSize="large" />
                    </AvatarAddWrapper>
                  </CardContent>
                </CardActionArea>
              </CardAddAction>
            </Tooltip>
          )
        )}
      </TasksWrapper>
    </DragDropContext>
  );
};

export default ProjectSection;
