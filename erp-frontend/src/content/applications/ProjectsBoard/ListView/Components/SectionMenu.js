import PropTypes from 'prop-types';

import { List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import React, { useCallback } from 'react';
import CustomPopover from 'src/components/CustomPopover';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { deleteTaskAsync, selectTaskData } from 'src/slices/taskSlice';
import { deleteSectionAsync } from 'src/slices/sectionSlice';
import { useSelector } from 'react-redux';

const SectionMenu = ({ anchorEl, open, onClose, section }) => {
    const { t } = useTranslation();
    const dispatch= useDispatch();
    const { tasks } = useSelector(selectTaskData);

    const handleDeleteSection = useCallback(async(sectionId) => {        
        onClose();
        if (Array.isArray(tasks) && tasks.length > 0) {
            tasks.forEach((task) => {
                if (task.section === sectionId) {
                    dispatch(deleteTaskAsync({ endPoint: 'project_tasks', id: task.id }));
                }
            });
        }
        await dispatch(deleteSectionAsync({ endPoint: 'project_section', id: sectionId }));
    }, []);


    return (
        <CustomPopover anchorEl={anchorEl} open={open} onClose={onClose}>

            <Stack direction={'column'} justifyContent={'center'} alignItems={'center'} padding={2} bgcolor={'white'}>
                <List>
                    <ListItem button onClick={() => handleDeleteSection(section.id)}>
                        <DeleteIcon />
                        <ListItemText primary={t('Delete')} />
                    </ListItem>
                </List>
            </Stack>
        </CustomPopover>
    )
}

SectionMenu.displayName = 'SectionMenu';

SectionMenu.propTypes = {
    section: PropTypes.object.isRequired,
    anchorEl: PropTypes.bool.isRequired,
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired
};

export default SectionMenu;