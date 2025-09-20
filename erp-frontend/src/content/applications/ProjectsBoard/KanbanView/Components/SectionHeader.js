import {
    Box,
    ClickAwayListener,
    ListItem,
    ListItemText,
    Menu, TextField,
    Tooltip,
    Typography,
    List as ListWrapper,
    styled,
    IconButton
} from '@mui/material'
import React, { useCallback, useState } from 'react'
import { useDispatch } from 'react-redux';
import { deleteSectionAsync, updateSectionAsync } from 'src/slices/sectionSlice';

import PropTypes from 'prop-types';

//icons
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DeleteForeverTwoToneIcon from '@mui/icons-material/DeleteForeverTwoTone';
import { useTranslation } from 'react-i18next';
import Label from 'src/components/Label';
import { useSelector } from 'react-redux';
import { deleteTaskAsync, selectTaskData } from 'src/slices/taskSlice';
import { SubscriptionsOutlined } from '@mui/icons-material';


const IconButtonEdit = styled(IconButton)(
    ({ theme }) => `
      margin-right: ${theme.spacing(0.5)};
      padding: ${theme.spacing(0.4)};
  
      .MuiSvgIcon-root {
        font-size: ${theme.typography.pxToRem(17)};
        color: ${theme.colors.primary.main};
      }
  `
);

const SectionHeader = ({section, sectionTasks}) => {
    const { tasks } = useSelector(selectTaskData);
    const { t } = useTranslation();
    const dispatch = useDispatch();

    const [isRenaming, setIsRenaming] = useState({});

    const [sectionAnchorEl, setSectionAnchorEl] = useState(null);
    const [selectedSection, setSelectedSection] = useState(null);

    const handleSectionMenuOpen = (event, section) => {
        setSectionAnchorEl(event.currentTarget);
        setSelectedSection(section);
    };

    const handleSectionMenuClose = () => {
        setSectionAnchorEl(null);
        setSelectedSection(null);
    };

    const handleRename = useCallback(async (sectionId) => {
        const name = isRenaming[sectionId]?.name || '';
        const data = { name };
        await dispatch(updateSectionAsync({ endPoint: 'project_section', data, id: sectionId }));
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


    const handleRenameInit = useCallback((sectionId, currentName) => {
        handleSectionMenuClose();
        setIsRenaming(prev => ({
            ...prev,
            [sectionId]: { renaming: true, name: currentName }
        }));
    }, []);

    const handleDelete = useCallback(async(sectionId) => {        
        handleSectionMenuClose();
        tasks.map((task)=>{
            if(task.section===sectionId) {
                dispatch(deleteTaskAsync({ endPoint: 'project_tasks', id: task.id }));
            }
        });
        await dispatch(deleteSectionAsync({ endPoint: 'project_section', id: sectionId }));
    }, [])


    return (
        <Box
            px={2}
            pt={2}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
        >
            {isRenaming[section.id]?.renaming ? (
                <ClickAwayListener onClickAway={() => handleRename(section.id)}>
                    <TextField
                        value={isRenaming[section.id].name}
                        size="small"
                        onMouseLeave={() => handleRename(section.id)}
                        onChange={(event) => handleChange(section.id, event)}
                        variant="outlined"
                        margin="dense"
                        autoFocus
                    />
                </ClickAwayListener>
            ) : (
                <Typography
                    color="inherit"
                    variant="h3"
                    onClick={() => handleRenameInit(section.id, section.name)}
                >
                    {section.name}
                </Typography>
            )}

            <Box display="flex" alignItems="center">
                <Label color="primary">
                    <b>{sectionTasks[section.id]?.length}</b>
                </Label>
                <Tooltip arrow placement="top" title={t('Menu')}>
                    <IconButtonEdit onClick={(event) => handleSectionMenuOpen(event, section)}>
                        <MoreVertIcon />
                    </IconButtonEdit>
                </Tooltip>

                <Menu
                    anchorEl={sectionAnchorEl}
                    open={Boolean(sectionAnchorEl) && selectedSection?.id === section.id}
                    onClose={handleSectionMenuClose}
                >
                    <ListWrapper
                        sx={{
                            p: 0
                        }}
                        component="nav"
                    >
                        <ListItem button onClick={() => handleRenameInit(section.id, section.name)}>
                            <EditTwoToneIcon fontSize='small'/>
                            <ListItemText primary={t('Rename')} />
                        </ListItem>
                        <ListItem button onClick={() => handleDelete(section.id)}>
                            <DeleteForeverTwoToneIcon fontSize='small'/>
                            <ListItemText primary={t('Delete')} />
                        </ListItem>
                    </ListWrapper>
                </Menu>
            </Box>

        </Box>
    )
}

// Define PropTypes
SectionHeader.propTypes = {
    section: PropTypes.object.isRequired,
    sectionTasks: PropTypes.object.isRequired

  };

export default SectionHeader;