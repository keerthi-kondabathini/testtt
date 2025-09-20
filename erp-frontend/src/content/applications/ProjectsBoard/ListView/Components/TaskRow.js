import { Avatar, Box, ClickAwayListener, IconButton, Stack, TableCell, TableRow, Tooltip, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import React, { useCallback, useState } from 'react';


//Icons
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import MoreVertIcon from '@mui/icons-material/MoreVert';


import { useTranslation } from 'react-i18next';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import { useDispatch } from 'react-redux';
import { updateTaskAsync } from 'src/slices/taskSlice';
import TaskMenu from './TaskMenu';
import SelectTaskUser from './SelectTaskUser';
import SelectTaskDate from './SelectTaskDate';
import { useSortable } from '@dnd-kit/sortable';
import TaskSkeleton from './TaskSkeleton';
import { CSS } from '@dnd-kit/utilities';
import DragContainer from './DragContainer';

//Calender



//Set color for avatars
const getColor = (char) => {
    const charCode = char?.charCodeAt(0); // Get the character code
    const red = (charCode * 997) % 256;
    const green = (charCode * 977) % 256;
    const blue = (charCode * 967) % 256;
    const color = `rgb(${red}, ${green}, ${blue})`;
    return color;
};

const TaskRow = ({ task }) => {
    const { t } = useTranslation();
    const dispatch = useDispatch();

    //Renaming task
    const [isTaskRenaming, setIsTaskRenaming] = useState({});

    const handleRenameInit = useCallback((taskId, currentName) => {
        setIsTaskRenaming(prev => ({
            ...prev,
            [taskId]: { renaming: true, name: currentName }
        }));
    }, []);

    const handleTaskRename = useCallback(async (taskId) => {
        const name = isTaskRenaming[taskId]?.name || '';
        const data = { name };
        await dispatch(updateTaskAsync({ endPoint: "project_tasks", data: data, id: taskId }));
        setIsTaskRenaming(prev => ({
            ...prev,
            [taskId]: { renaming: false, name: '' }
        }));
    }, [dispatch, isTaskRenaming]);

    const handleChange = useCallback((taskId, event) => {
        setIsTaskRenaming(prev => ({
            ...prev,
            [taskId]: {
                ...prev[taskId],
                name: event.target.value
            }
        }));
    }, []);

    const handleKeyPress = (event, taskId) => {
        if (event.key === 'Enter') {
            handleTaskRename(taskId);
            setIsTaskRenaming({});
        }
    };

    //Handle Task Menu
    const [isTaskMenuOpen, setIsTaskMenuOpen] = useState(null);

    const handleTaskMenuOpen = (event) => {
        setIsTaskMenuOpen(event.currentTarget)
    }

    const handleTaskMenuClose = () => {
        setIsTaskMenuOpen(null);
    }

    //DND

    const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
        id: task.id,
        data: {
            type: 'task',
            task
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
                <TableCell width={'30%'}>
                    <ClickAwayListener onClickAway={() => setIsTaskRenaming({})}>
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
                            <Tooltip arrow placement="top" title={t('Drag tasks up & down')} >
                                <IconButton className="drag-icon" sx={{ opacity: 0, transition: 'opacity 0.3s ease' }} {...attributes} {...listeners}>
                                    <DragIndicatorIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip arrow placement="top" title={t('Mark a task completed')} >
                                <IconButton className="drag-icon" sx={{ opacity: 0, transition: 'opacity 0.3s ease' }} >
                                    <TaskAltIcon color='primary' fontSize='10' />
                                </IconButton>
                            </Tooltip>

                            {isTaskRenaming[task.id]?.renaming ? (

                                <CustomTextField
                                    value={isTaskRenaming[task.id].name}
                                    size="small"
                                    onMouseLeave={() => handleTaskRename(task.id)}
                                    onChange={(event) => handleChange(task.id, event)}
                                    autoFocus
                                    onKeyDown={(event) => handleKeyPress(event, task.id)}

                                />

                            ) : (
                                <Typography
                                    onClick={() => handleRenameInit(task.id, task.name)}
                                    sx={{ flexGrow: 1 }}
                                >
                                    {task.name}
                                </Typography>
                            )}



                            <Tooltip arrow placement="top" title={t('Task Menu')} >
                                <IconButton
                                    className="additional-icons" sx={{ opacity: 0, transition: 'opacity 0.3s ease' }}
                                    onClick={(event) => handleTaskMenuOpen(event)}
                                >
                                    <MoreVertIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>

                            <TaskMenu
                                anchorEl={isTaskMenuOpen}
                                open={Boolean(isTaskMenuOpen)}
                                onClose={handleTaskMenuClose}
                                task={task} />


                        </Stack>
                    </ClickAwayListener>
                </TableCell>
                <TableCell width={'15%'}>
                    {
                        task?.assignee ? <Stack justifyContent={'flex-start'} alignItems={'center'}>
                            <Tooltip arrow placement="top" key={task?.assignee?.id} title={task?.assignee?.name}>
                                <Box>
                                    <Avatar
                                        style={{
                                            cursor: 'pointer',
                                            height: '20px',
                                            width: '20px',
                                            backgroundColor: getColor(task?.assignee?.username?.charAt(0)),
                                            color: 'white',
                                            marginRight: '8px'
                                        }}
                                    >
                                        {task?.assignee?.username?.charAt(0)}
                                    </Avatar>
                                </Box>
                            </Tooltip>
                        </Stack> : <SelectTaskUser task={task} />
                    }
                </TableCell>
                <TableCell width={'15%'}>
                    <SelectTaskDate task={task} />
                </TableCell>
                <TableCell width={'10%'}></TableCell>
                <TableCell width={'15%'}></TableCell>
                <TableCell width={'15%'}></TableCell>
            </TableRow>
        </React.Fragment>
    )
}

TaskRow.displayName = 'DropDownRows';

TaskRow.propTypes = {
    task: PropTypes.object.isRequired
};

export default TaskRow;