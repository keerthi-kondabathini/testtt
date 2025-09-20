import { ClickAwayListener, IconButton, Stack, TableCell, TableRow, Tooltip } from '@mui/material';
import React, { useRef, useEffect, useState, useCallback } from 'react'
import CustomTextField from 'src/components/CustomFields/CustomTextField';

//icons
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { selectProjectData } from 'src/slices/projectSlice';
import { useDispatch } from 'react-redux';
import { createSectionAsync, selectSectionData } from 'src/slices/sectionSlice';

const AddSectionForm = ({ closeForm, setIsLoadingSection, setIsNewSection }) => {
    const { t } = useTranslation();
    const [sectionName, setSectionName] = useState('Untitled Section');


    const { selectedProject } = useSelector(selectProjectData);
    const { sections } = useSelector(selectSectionData);

    const dispatch = useDispatch();


    const handleKeyDown = useCallback(
        async (event) => {
            if (event.key === 'Enter' && sectionName?.length > 1) {
                closeForm();
                setIsLoadingSection(true);
                const order = sections?.length;
                let data = { name: sectionName, project: selectedProject.id, order: order };
                const response = await dispatch(
                    createSectionAsync({ endPoint: 'project_section', data })
                );
                setIsLoadingSection(false);
                setSectionName('');

                if (response.payload) {
                    setIsNewSection(response.payload); // Trigger the callback with the newly created section data
                }

            }
        },
        [dispatch, sectionName, selectedProject]
    );

    const textFieldRef = useRef(null);

    useEffect(() => {
        if (textFieldRef.current) {
            textFieldRef.current.focus();
        }
    }, []);


    return (
        <TableRow >
            <ClickAwayListener onClickAway={closeForm}>
                <TableCell width={'30%'}>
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

                        <Tooltip arrow placement="top" title={t('Expand section')} >
                            <IconButton aria-label="expand row" size="small">
                                <ArrowRightIcon />
                            </IconButton>
                        </Tooltip>

                        <CustomTextField
                            ref={textFieldRef}
                            size="small"
                            onChange={(e) => setSectionName(e.target.value)}
                            value={sectionName}
                            onKeyDown={handleKeyDown}
                            autoFocus
                            variant="outlined"
                            margin="dense"
                        />


                        <Tooltip arrow placement="top" title={t('Add new task')} >
                            <IconButton >
                                <AddIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>


                        <Tooltip arrow placement="top" title={t('Section Menu')} >
                            <IconButton>
                                <MoreVertIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>

                    </Stack>
                </TableCell>
            </ClickAwayListener>
        </TableRow>

    )
}

export default AddSectionForm;