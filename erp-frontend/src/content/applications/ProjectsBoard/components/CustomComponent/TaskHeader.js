import { Box, styled, IconButton, Button, useTheme } from '@mui/material';
import React from 'react';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import SubjectIcon from '@mui/icons-material/Subject';
import InsertLinkIcon from '@mui/icons-material/InsertLink';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import KeyboardTabIcon from '@mui/icons-material/KeyboardTab';
import CheckIcon from '@mui/icons-material/Check';
import { Fullscreen } from '@mui/icons-material';
import useMediaQuery from '@mui/material/useMediaQuery';
import TaskComplete from './TaskComplete';


function TaskHeader({ small }) {
    const theme = useTheme();
    const isXs = useMediaQuery(theme.breakpoints.only('xs'));
    const isSm = useMediaQuery(theme.breakpoints.only('sm'));
    const isMd = useMediaQuery(theme.breakpoints.only('md'));
    const isLg = useMediaQuery(theme.breakpoints.only('lg'));
    const isXl = useMediaQuery(theme.breakpoints.only('xl'));

    const StyledHeaderBox = styled(Box)(({ theme }) => ({
        width: '100%',
        padding: theme.spacing(3.25, 3.375), // 26px 27px
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderBottom: `1px solid ${theme.palette.grey[500]}`, // Using theme color
        boxShadow: '0px 4px 4px -2px gray',
        position: 'sticky',
        top: 0,
        backgroundColor: theme.palette.background.paper, // Using theme background
        opacity: 1,
        zIndex: "1000", // Using theme zIndex
    }));

    return (
        <StyledHeaderBox>
            {isXs || isSm ? (
                <TaskComplete />
            ) : (
                <Button startIcon={<CheckIcon />} variant="outlined">
                    Mark Completed
                </Button>
            )}


            <Box style={{ display: "flex" }}>
                <IconButton>
                    <ThumbUpIcon />
                </IconButton>

                <IconButton>
                    <AttachFileIcon />
                </IconButton>

                {isXs || isSm ? (
                    null
                ) : (
                    <>
                        <IconButton>
                            <SubjectIcon />
                        </IconButton>
                        <IconButton>
                            <InsertLinkIcon />
                        </IconButton>
                        <IconButton>
                            <Fullscreen />
                        </IconButton>
                    </>
                )}
                <IconButton>
                    <MoreHorizIcon />
                </IconButton>
                <IconButton>
                    <KeyboardTabIcon />
                </IconButton>
            </Box>
        </StyledHeaderBox >

    )
}

export default TaskHeader