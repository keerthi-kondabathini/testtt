import {
  Avatar,
  AvatarGroup,
  ClickAwayListener,
  IconButton,
  Stack,
  TableCell,
  TableRow,
  Tooltip,
  Typography
} from '@mui/material';
import React, { useCallback, useEffect, useMemo, useState } from 'react';

import PropTypes from 'prop-types';

//icons
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from '@mui/icons-material/MoreVert';



import { useSelector } from 'react-redux';
import { selectTaskData } from 'src/slices/taskSlice';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import { updateSectionAsync } from 'src/slices/sectionSlice';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import SectionMenu from './SectionMenu';
import AddTaskForm from './AddTaskForm';
import TaskSkeleton from './TaskSkeleton';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import SectionSkeleton from './SectionSkeleton';
import TaskRow from './TaskRow';
import DragContainer from './DragContainer';

const getColor = (char) => {
  const charCode = char?.charCodeAt(0); // Get the character code
  const red = (charCode * 997) % 256;
  const green = (charCode * 977) % 256;
  const blue = (charCode * 967) % 256;
  const color = `rgb(${red}, ${green}, ${blue})`;
  return color;
};

const renderSurplusAvatars = (surplus) => {
  if (surplus === 0) {
    return null; // No surplus avatars, return nothing
  } else {
    return (
      <Tooltip arrow placement="top" title={`View All`}>
        <Avatar
          style={{
            cursor: 'pointer',
            height: '20px',
            width: '20px',
            backgroundColor: 'black',
            color: 'white',
            marginRight: '10px'
          }}
        >
          +{surplus}
        </Avatar>
      </Tooltip>
    );
  }
};

const SectionRow = ({ section, isNewSection }) => {
  const maxAvatarsToShow = 3;
  const [isExpandSection, setIsExpandSection] = useState(true);
  const [assignee, setAssignee] = useState([]);
  const [isSectionMenuOpen, setIsSectionMenuOpen] = useState(null);
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [isLoadingTask, setIsLoadingTask] = useState(false);

  const [isRenaming, setIsRenaming] = useState({});

  const { t } = useTranslation();

  const { tasks } = useSelector(selectTaskData);
  const filteredTasks = tasks.filter(task => task.section === section.id);

  const taskIds = useMemo(() => {
    return tasks?.map((task) => task.id)
  }, [tasks]);


  useEffect(() => {
    if (isNewSection) {
      setIsTaskFormOpen(true);
    }
  }, [isNewSection]);

  useEffect(() => {

    if (tasks.length > 0) {
      const uniqueAssignees = new Map();

      tasks.forEach((task) => {
        if (task?.section === section.id) {

          if (task?.assignee) {
            uniqueAssignees.set(task?.assignee?.id, task?.assignee);
          }
        }
      });
      setAssignee(Array.from(uniqueAssignees.values()));
    }
  }, [tasks, section]);

  const handleToggleSectionExpand = () => {
    setIsExpandSection(!isExpandSection);
  }

  const dispatch = useDispatch();

  const handleRename = useCallback(async (sectionId) => {
    const name = isRenaming[sectionId]?.name || '';
    const data = { name };
    await dispatch(updateSectionAsync({ endPoint: 'project_section', data, id: sectionId }));
    setIsTaskFormOpen(true);
    setIsRenaming(prev => ({
      ...prev,
      [sectionId]: { renaming: false, name: '' }
    }));
  }, [dispatch, isRenaming]);

  const handleChange = useCallback((sectionId, event) => {
    setIsRenaming(prev => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        name: event.target.value
      }
    }));
  }, []);

  const handleKeyPress = (event, sectionId) => {
    if (event.key === 'Enter') {
      handleRename(sectionId);
      setIsRenaming({});
    }
  };


  const handleRenameInit = useCallback((sectionId, currentName) => {
    setIsRenaming(prev => ({
      ...prev,
      [sectionId]: { renaming: true, name: currentName }
    }));
  }, []);


  const handleSectionMenuOpen = (event) => {
    setIsSectionMenuOpen(event.currentTarget)
  }

  const handleSectionMenuClose = () => {
    setIsSectionMenuOpen(null);
  }

  //DND

  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: section.id,
    data: {
      type: 'section',
      section
    }
  })

  const style = {
    transition,
    transform: CSS.Transform.toString(transform)
  }

  if (isDragging) {
    return <DragContainer ref={setNodeRef} style={style} />
  }




  return (
    <React.Fragment>
      <TableRow component={'div'} ref={setNodeRef} style={style}>
        <TableCell width={'30%'} onClick={handleToggleSectionExpand}>
          <ClickAwayListener onClickAway={() => setIsRenaming({})}>
            <Stack
              direction="row"
              justifyContent="flex-start"
              alignItems="center"
              sx={{
                position: 'relative',
                '&:hover .drag-icon, &:hover .additional-icons': { opacity: 1 },
                cursor: 'pointer'
              }}
            >
              <Tooltip arrow placement="top" title={t('Drag sections up & down')} >
                <IconButton className="drag-icon" sx={{ opacity: 0, transition: 'opacity 0.3s ease' }} {...attributes} {...listeners}>
                  <DragIndicatorIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip arrow placement="top" title={t('Expand section')} >
                <IconButton aria-label="expand row" size="small">
                  {isExpandSection ? <ArrowDropDownIcon /> : <ArrowRightIcon />}
                </IconButton>
              </Tooltip>
              {isRenaming[section.id]?.renaming ? (

                <CustomTextField
                  value={isRenaming[section.id].name}
                  size="small"
                  onMouseLeave={() => handleRename(section.id)}
                  onChange={(event) => handleChange(section.id, event)}
                  autoFocus
                  onKeyDown={(event) => handleKeyPress(event, section.id)}

                />

              ) : (
                <Typography
                  onClick={() => handleRenameInit(section.id, section.name)}
                  sx={{ flexGrow: 1 }}
                >
                  {section.name}
                </Typography>
              )}

              <Tooltip arrow placement="top" title={t('Add new task')} >
                <IconButton
                  className="additional-icons" sx={{ opacity: 0, transition: 'opacity 0.3s ease' }}
                  onClick={() => setIsTaskFormOpen(true)}>
                  <AddIcon fontSize="small" />
                </IconButton>
              </Tooltip>


              <Tooltip arrow placement="top" title={t('Section Menu')} onClick={(event) => handleSectionMenuOpen(event)}>
                <IconButton className="additional-icons" sx={{ opacity: 0, transition: 'opacity 0.3s ease' }}>
                  <MoreVertIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              <SectionMenu
                anchorEl={isSectionMenuOpen}
                open={Boolean(isSectionMenuOpen)}
                onClose={handleSectionMenuClose}
                section={section} />


            </Stack>
          </ClickAwayListener>
        </TableCell>
        <TableCell width={'15%'}>
          <Stack justifyContent={'flex-start'} alignItems={'center'}>
            <AvatarGroup
              max={maxAvatarsToShow}
              renderSurplus={renderSurplusAvatars}
            >
              {[...assignee].map((emp) => (
                <Tooltip arrow placement="top" key={emp?.id} title={emp?.name}>
                  <Avatar
                    style={{
                      cursor: 'pointer',
                      height: '20px',
                      width: '20px',
                      backgroundColor: getColor(emp?.username?.charAt(0)),
                      color: 'white'
                    }}
                  >
                    {emp?.username?.charAt(0)}
                  </Avatar>
                </Tooltip>
              ))}
            </AvatarGroup>
          </Stack>
        </TableCell>
      </TableRow>
      {isLoadingTask && <TaskSkeleton />}
      {
        isTaskFormOpen && <AddTaskForm
          closeForm={() => setIsTaskFormOpen(false)}
          section={section}
          setIsLoadingTask={setIsLoadingTask}
          setIsTaskFormOpen={setIsTaskFormOpen}
          setIsExpandSection={setIsExpandSection} />
      }


      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        {
          isExpandSection && filteredTasks?.map((task) => {
            return <TaskRow key={task.id} task={task} />
          })

        }
      </SortableContext>
    </React.Fragment>
  );
};


SectionRow.displayName = 'SectionRow';

SectionRow.propTypes = {
  section: PropTypes.object.isRequired
};

export default SectionRow;
