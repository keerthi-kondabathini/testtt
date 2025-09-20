import { ClickAwayListener, IconButton, Stack, TableCell, TableRow, Tooltip } from '@mui/material';
import React, { useCallback, useEffect, useRef, useState } from 'react'
import CustomTextField from 'src/components/CustomFields/CustomTextField';

//icon
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { selectProjectData } from 'src/slices/projectSlice';
import { createTaskAsync, selectTaskData } from 'src/slices/taskSlice';

const AddTaskForm = ({closeForm, setIsLoadingTask, section, setIsTaskFormOpen, setIsExpandSection}) => {

    const { t } = useTranslation();
    const { tasks } = useSelector(selectTaskData);

    const [taskName, setTaskName] = useState('New Task');
    const { selectedProject } = useSelector(selectProjectData);

    const dispatch = useDispatch();


    const handleKeyDown = useCallback(
        async (event) => {
            if (event.key === 'Enter' && taskName?.length > 1) {
                closeForm();
                setIsLoadingTask(true);
                const order= tasks?.length;
                
                const data = {
                    name: taskName,
                    section: section.id,
                    project: selectedProject.id,
                    order: order
                  };
                await dispatch(createTaskAsync({ endPoint: 'project_tasks', data }));

                setIsLoadingTask(false);
                setTaskName('');
                setIsExpandSection(true);
                setIsTaskFormOpen(true);

            }
        },
        [dispatch, taskName, selectedProject]
    );

    const textFieldRef = useRef(null);

    useEffect(() => {
        if (textFieldRef.current) {
            textFieldRef.current.focus();
        }
    }, []);


    return (
        <TableRow >
            <TableCell width={'30%'}>
                <ClickAwayListener onClickAway={closeForm}>
                    <Stack
                        direction="row"
                        justifyContent="flex-start"
                        alignItems="center"
                    >
                        <Tooltip arrow placement="top" title={t('Drag sections up & down')} >
                            <IconButton >
                                <DragIndicatorIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip arrow placement="top" title={t('Completed task mark')} >
                            <IconButton >
                                <TaskAltIcon color='primary' fontSize='10' />
                            </IconButton>
                        </Tooltip>


                        <CustomTextField
                        ref={textFieldRef}
                        size="small"
                        onChange={(e) => setTaskName(e.target.value)}
                        value={taskName}
                        onKeyDown={handleKeyDown}
                        autoFocus
                        variant="outlined"
                        margin="dense"

                        />

                        <Tooltip arrow placement="top" title={t('Section Menu')} >
                            <IconButton >
                                <MoreVertIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>


                    </Stack>
                </ClickAwayListener>
            </TableCell>
        </TableRow>
    )
}

export default AddTaskForm;