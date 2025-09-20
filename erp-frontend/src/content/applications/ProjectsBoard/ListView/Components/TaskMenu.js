import PropTypes from 'prop-types';

import { List, ListItem, ListItemText, Stack } from '@mui/material';
import React, { useCallback } from 'react';
import CustomPopover from 'src/components/CustomPopover';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { deleteTaskAsync } from 'src/slices/taskSlice';

const TaskMenu = ({ anchorEl, open, onClose, task }) => {
    const { t } = useTranslation();
    const dispatch= useDispatch();

    const handleDeleteTask = useCallback(async(taskId) => {        
        onClose();
        dispatch(deleteTaskAsync({ endPoint: 'project_tasks', id: taskId }));
    }, []);


    return (
        <CustomPopover anchorEl={anchorEl} open={open} onClose={onClose}>

            <Stack direction={'column'} justifyContent={'center'} alignItems={'center'} padding={2} bgcolor={'white'}>
                <List>
                    <ListItem button onClick={() => handleDeleteTask(task.id)}>
                        <DeleteIcon />
                        <ListItemText primary={t('Delete')} />
                    </ListItem>
                </List>
            </Stack>
        </CustomPopover>
    )
}

TaskMenu.displayName = 'TaskMenu';

TaskMenu.propTypes = {
    task: PropTypes.object.isRequired,
    anchorEl: PropTypes.bool.isRequired,
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired
};

export default TaskMenu;