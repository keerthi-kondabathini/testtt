import { forwardRef, useState, useRef } from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import {
  Box,
  LinearProgress,
  Card,
  Tooltip,
  List as ListWrapper,
  ListItem,
  ListItemText,
  Menu,
  Button,
  IconButton,
  Typography,
  styled,
  Chip
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import CommentTwoToneIcon from '@mui/icons-material/CommentTwoTone';
import MoreHorizTwoToneIcon from '@mui/icons-material/MoreHorizTwoTone';
import AttachFileTwoToneIcon from '@mui/icons-material/AttachFileTwoTone';
import FormatListBulletedTwoToneIcon from '@mui/icons-material/FormatListBulletedTwoTone';
import VisibilityTwoToneIcon from '@mui/icons-material/VisibilityTwoTone';
import DeleteForeverTwoToneIcon from '@mui/icons-material/DeleteForeverTwoTone';
import ArchiveTwoToneIcon from '@mui/icons-material/ArchiveTwoTone';

import UserSelect from './components/CustomComponent/UserSelect';
import DeadLine from './components/CustomComponent/Date';
import SideDrawer from './components/CustomComponent/SideDrawer';
import { useDispatch } from 'react-redux';
import {
  updateTask,
  cleanMessageLog,
  deleteTask
} from 'src/slices/projectSlice';
import TaskComplete from './components/CustomComponent/TaskComplete';
import { deleteTaskAsync, updateTaskAsync, getOneTaskAsync } from 'src/slices/taskSlice';

//Theme
const LinearProgressWrapper = styled(LinearProgress)(
  ({ theme }) => `
      flex-grow: 1;
      height: 8px;
      background-color: ${theme.colors.alpha.black[10]};

      .MuiLinearProgress-barColorPrimary {
        background-color: ${theme.colors.primary.main};
        border-top-right-radius: ${theme.general.borderRadius};
        border-bottom-right-radius: ${theme.general.borderRadius};
      }
`
);

const ButtonWrapper = styled(Button)(
  ({ theme }) => `
      padding: ${theme.spacing(0.5)} ${theme.spacing(1)};
      min-width: 32px;

      .MuiSvgIcon-root {
        color: ${theme.colors.alpha.black[30]};
        margin-right: ${theme.spacing(1)};
      }

      &:hover {
        .MuiSvgIcon-root {
          color: ${theme.colors.primary.main};
        }
      }
`
);

function getColorByPriority(priority) {
  switch (priority) {
    case 'High':
      return 'red';
    case 'Low':
      return 'green';
    case 'Medium':
      return 'orange';
    case 'Urgent':
      return 'purple';
    case 'Normal':
      return '#004a77';
  }
}


const Task = forwardRef(({ dragging, task, sectionId, ...rest }, ref) => {
  const [onMenuOpen, menuOpen] = useState(false);
  const [allowSideDrawer, setAllowSideDrawer] = useState(false);
  const moreRef = useRef(null);
  const { t } = useTranslation();
  let dispatch = useDispatch();
  console.log(task);

  function updateTaskByID(update) {
    console.log(task.id);
    dispatch(updateTaskAsync({ endPoint: "project_tasks", data: update, id: task.id }));
    cleanMessageLog();
  }

  function assignTask() {
    dispatch(getOneTaskAsync(task.id));
    cleanMessageLog();
    setAllowSideDrawer(true);
    menuOpen(false);
  }

  function handleDeleteTask() {
    dispatch(deleteTaskAsync({ endPoint: 'project_tasks', id: task.id }));
  }

  //Menu
  const openMenu = () => {
    menuOpen(true);
  };

  const closeMenu = () => {
    menuOpen(false);
  };

  //functions
  const getNumberOfDays = (date) => {
    /* if (date) {
      let givenDate = new Date(date);
      let currentDate = new Date();
      const differenceMS = givenDate - currentDate;
      let days = Math.ceil(differenceMS / (1000 * 60 * 60 * 24));
      if (days > 0) {
        return days;
      } else {
        return 0;
      }
    }
    return 0; */
    if (date) {
      let givenDate = new Date(date);
      let currentDate = new Date();
      
      // Resetting time to midnight
      givenDate.setHours(0, 0, 0, 0);
      currentDate.setHours(0, 0, 0, 0);
  
      const differenceMS = givenDate - currentDate;
      const days = Math.ceil(differenceMS / (1000 * 60 * 60 * 24));
      return days > 0 ? days : 0;
    }
    return 0;
  };

  return (
    <>
      <Box key={task.id} ref={ref} {...rest}>
        <Card
          sx={{
            m: 2,
            p: 2,
            cursor: 'ponter'
          }}
          className={clsx({ dragging })}
          raised={dragging}
          variant={dragging ? 'elevation' : 'outlined'}
        >
          <Box onClick={assignTask}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <TaskComplete />
              <Typography variant="h4" noWrap style={{ marginLeft: '3px' }}>
                {task?.name}
              </Typography>
            </Box>

            {task?.priority?.name && (
              <Chip
                label={task?.priority?.name}
                style={{
                  backgroundColor: getColorByPriority(task?.priority?.name),
                  height: '30px',
                  width: '80px',
                  color: 'white'
                }}
              >
                {' '}
              </Chip>
            )}

            <Box py={1}>
              {task?.comments?.length > 0 && (
                <Tooltip placement="top" arrow title={t('Comments')}>
                  <ButtonWrapper size="small" color="primary">
                    <CommentTwoToneIcon />
                    {task?.comments?.length}
                  </ButtonWrapper>
                </Tooltip>
              )}
              {task?.attachments > 0 && (
                <Tooltip placement="top" arrow title={t('File attachments')}>
                  <ButtonWrapper size="small" color="primary">
                    <AttachFileTwoToneIcon />
                    {task?.attachments}
                  </ButtonWrapper>
                </Tooltip>
              )}
              {task?.sub_tasks?.length > 0 && (
                <Tooltip placement="top" arrow title={t('Subtasks')}>
                  <ButtonWrapper size="small" color="primary">
                    <FormatListBulletedTwoToneIcon />
                    {task?.sub_tasks?.length}
                  </ButtonWrapper>
                </Tooltip>
              )}
            </Box>

            <Box>
              <Typography variant="subtitle1">
                {task?.due_date
                  ? `due in ${getNumberOfDays(task?.due_date)} days`
                  : `due`}
              </Typography>
              <LinearProgressWrapper
                value={task?.due_date ? getNumberOfDays(task?.due_date) : 0}
                color="primary"
                variant="determinate"
              />
            </Box>
          </Box>

          <Box>
            <Box
              pt={2}
              display="flex"
              alignItems="center"
              justifyContent="space-between"
            >
              <UserSelect
                assineeTask={true}
                updatedAssigne={updateTaskByID}
                assignee={task?.assignee}
                id={task?.assignee?.id}
              />
              <DeadLine taskDate={task?.due_date} updateDate={updateTaskByID} />

              {/* <Box>
              {task?.members?.length > 0 && (
                <AvatarGroup max={4}>
                  {task?.members?.map((member) => (
                    <Tooltip
                      arrow
                      placement="top"
                      key={member?.name}
                      title={member?.name}
                    >
                      <Avatar
                        sx={{
                          width: 30,
                          height: 30
                        }}
                        key={member?.id}
                        src={member?.avatar}
                      />
                    </Tooltip>
                  ))}
                </AvatarGroup>
              )}
            </Box> */}

              <IconButton
                color="inherit"
                size="small"
                onClick={openMenu}
                ref={moreRef}
              >
                <MoreHorizTwoToneIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Card>
      </Box>

      <Menu
        disableScrollLock
        keepMounted
        anchorEl={moreRef.current}
        open={onMenuOpen}
        onClose={closeMenu}
        anchorOrigin={{
          vertical: 'center',
          horizontal: 'center'
        }}
        transformOrigin={{
          vertical: 'center',
          horizontal: 'center'
        }}
      >
        <ListWrapper
          sx={{
            p: 1
          }}
          component="nav"
        >
          <ListItem button>
            <VisibilityTwoToneIcon />
            <ListItemText primary={t('View details')} />
          </ListItem>
          <ListItem button>
            <ArchiveTwoToneIcon />
            <ListItemText primary={t('Move to archive')} />
          </ListItem>
          <ListItem button onClick={() => handleDeleteTask(task.id)}>
            <DeleteForeverTwoToneIcon />
            <ListItemText primary={t('Delete')} />
          </ListItem>
        </ListWrapper>
      </Menu>

      <SideDrawer
        open={allowSideDrawer}
        sectionId={sectionId}
        onClose={() => setAllowSideDrawer(false)}
      />
    </>
  );
});

Task.displayName = 'Task';

Task.propTypes = {
  dragging: PropTypes.bool.isRequired,
  sectionId: PropTypes.string.isRequired,
  index: PropTypes.number,
  task:PropTypes.object.isRequired
};

Task.defaultProps = {
  dragging: false
};

export default Task;
