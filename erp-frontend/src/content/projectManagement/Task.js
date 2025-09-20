// import * as React from 'react';
// import { forwardRef, useState, useRef, useEffect } from 'react';
// import clsx from 'clsx';
// import PropTypes from 'prop-types';
// import {
//   Avatar,
//   Box,
//   LinearProgress,
//   Card,
//   Tooltip,
//   List as ListWrapper,
//   ListItem,
//   ListItemText,
//   Menu,
//   MenuItem,
//   Button,
//   IconButton,
//   Typography,
//   AvatarGroup,
//   styled,
//   Drawer,
//   TextField,
//   Stack,
//   useTheme,
//   ListItemButton,
//   Chip
// } from '@mui/material';
// import { formatDistance } from 'date-fns';
// import { Axios } from '../../services/axios';
// import { useTranslation } from 'react-i18next';

// import CommentTwoToneIcon from '@mui/icons-material/CommentTwoTone';
// import MoreHorizTwoToneIcon from '@mui/icons-material/MoreHorizTwoTone';
// import AttachFileTwoToneIcon from '@mui/icons-material/AttachFileTwoTone';
// import FormatListBulletedTwoToneIcon from '@mui/icons-material/FormatListBulletedTwoTone';
// import VisibilityTwoToneIcon from '@mui/icons-material/VisibilityTwoTone';
// import DeleteForeverTwoToneIcon from '@mui/icons-material/DeleteForeverTwoTone';
// import ArchiveTwoToneIcon from '@mui/icons-material/ArchiveTwoTone';
// import { useFormik } from 'formik';
// import PickerWithButtonField from './components/Date';
// import TaskComplete from './components/TaskComplete';
// import NavigateNextIcon from '@mui/icons-material/NavigateNext';
// import UserSelection from './components/UserSelection';
// import SelectProject from './components/SelectProject';
// import SideDrawer from './components/SideDrawer';
// import Collaborators from './components/Collaborators';
// import Priority from './components/Priority';
// import Editor from './components/Editor';
// import Paper from '@mui/material/Paper';
// import Divider from '@mui/material/Divider';
// import Skeleton from '@mui/material/Skeleton';
// import { useDispatch, useSelector } from 'src/store';
// import {
//   deleteTask,
//   updateTask,
//   cleanMessageLog,
//   createTasks,
//   addselectedTask,
//   checkIsTask,
//   getOneTask
// } from 'src/slices/projectSlice';
// import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

// const taskSelector = (state, taskId) => {
//   const { tasks, members } = state.projectsBoard;
//   const task = tasks.byId[taskId];

//   return {
//     ...task,
//     members: task.memberIds.map((memberId) => members.byId[memberId])
//   };
// };

// let allow = true;

// const LinearProgressWrapper = styled(LinearProgress)(
//   ({ theme }) => `
//       flex-grow: 1;
//       height: 8px;
//       background-color: ${theme.colors.alpha.black[10]};

//       .MuiLinearProgress-barColorPrimary {
//         background-color: ${theme.colors.primary.main};
//         border-top-right-radius: ${theme.general.borderRadius};
//         border-bottom-right-radius: ${theme.general.borderRadius};
//       }
// `
// );

// const ButtonWrapper = styled(Button)(
//   ({ theme }) => `
//       padding: ${theme.spacing(0.5)} ${theme.spacing(1)};
//       min-width: 32px;

//       .MuiSvgIcon-root {
//         color: ${theme.colors.alpha.black[30]};
//         margin-right: ${theme.spacing(1)};
//       }

//       &:hover {
//         .MuiSvgIcon-root {
//           color: ${theme.colors.primary.main};
//         }
//       }
// `
// );

// const Task = forwardRef(
//   (
//     {
//       task,
//       taskId,
//       dragging,
//       index,
//       list,
//       getData,
//       section,
//       sections,
//       showCard,
//       closeBox,
//       projectId,
//       ...rest
//     },
//     ref
//   ) => {
//     // const task = useSelector((state) => taskSelector(state, taskId));

//     const { t } = useTranslation();
//     const [onMenuOpen, menuOpen] = useState(false);
//     const [removeTask, setRemoveTask] = useState(false); //taskDelete
//     const [newTaskName, setNewTaskName] = useState(task.name); // Edit Task Name
//     const [isHover, setIsHover] = useState(false); //Hover to show calander
//     const [fixedData, setFixedData] = useState(false); // allow selected data to represent
//     const [logoHover, setLogoHover] = useState(false);
//     const [addSubTasks, setAddSubTasks] = useState(false); //addsub tasks invoke
//     const [newSubTask, setNewSubTask] = useState(null);
//     const [anchorEl, setAnchorEl] = useState(null);
//     const [showMenu, setShowMenu] = useState(false);
//     const [isDrawerOpen, setIsDrawerOpen] = useState(false);
//     const [isTaskDrawerOpen, setTaskDrawerOpen] = useState(false);
//     const { taskLoading } = useSelector((state) => state.projectReducer);

//     let dispatch = useDispatch();
//     const moreRef = useRef(null);
//     let theme = useTheme();

//     const openMenu = () => {
//       menuOpen(true);
//     };

//     const closeMenu = () => {
//       menuOpen(false);
//     };

//     function getColorByPriority(priority) {
//       switch (priority) {
//         case 'High':
//           return 'red';
//         case 'Low':
//           return 'green';
//         case 'Medium':
//           return 'orange';
//         case 'Urgent':
//           return 'purple';
//       }
//     }

//     function updateTaskByID(update) {
//       dispatch(updateTask({ taskId: taskId, update: update }));
//       cleanMessageLog();
//     }

//     useEffect(() => {
//       if (removeTask) {
//         // dispatch(deleteTask(taskId));
//       }
//     }, [removeTask]);

//     // drawer-open-close
//     function assignTask() {
//       // console.log("open drawer")
//       dispatch(addselectedTask(task));
//       dispatch(getOneTask(task.id));
//       dispatch(checkIsTask(true));
//       setTaskDrawerOpen(true);
//       setShowMenu(false);
//       menuOpen(false);
//     }

//     //Formik schema

//     function updateDate(data) {
//       // console.log(data, "updatedata")
//       if (data) {
//         return updateTaskByID({
//           due_date: data
//         });
//       } else {
//         console.log('error in getting date');
//         return null;
//       }
//     }

//     //due_date to days, hover
//     const getNumberOfDays = (date) => {
//       let givenDate = new Date(date);
//       let currentDate = new Date();
//       const differenceMS = givenDate - currentDate;
//       let days = Math.ceil(differenceMS / (1000 * 60 * 60 * 24));
//       if (days > 0) {
//         return days;
//       } else {
//         return 0;
//       }
//     };

//     function handleMouseEnter() {
//       setIsHover(true);
//     }
//     function handleMouseLeave() {
//       setIsHover(false);
//     }

//     function considerMenu(e) {
//       setAnchorEl(e.currentTarget);
//       setShowMenu(true);
//     }
//     function handleClose() {
//       setAnchorEl(null);
//       setShowMenu(false);
//     }

//     const CustomMenuItem = ({ data, id }) => (
//       <MenuItem
//         style={{
//           display: 'flex',
//           justifyContent: 'space-between',
//           position: 'relative', // Set position to relative
//           width: 'auto'
//           // flexWrap:"nowrap"
//         }}
//       >
//         {data.id == id && (
//           <>
//             <Stack direction="row" alignItems="center">
//               <IconButton>
//                 <TaskComplete />
//               </IconButton>
//               <Typography variant="body">{data.name}</Typography>
//             </Stack>

//             <Stack direction="row" alignItems="flex-start">
//               <IconButton>
//                 <UserSelection
//                   updatedAssigne={updateTaskByID}
//                   assignee={task.assignee}
//                 />
//               </IconButton>
//               <IconButton>
//                 <PickerWithButtonField
//                   onDataChange={updateDate}
//                   taskDate={task?.due_date}
//                   setFixedData={setFixedData}
//                 />
//               </IconButton>
//               <IconButton onClick={assignTask}>
//                 <NavigateNextIcon />
//               </IconButton>
//             </Stack>
//           </>
//         )}
//       </MenuItem>
//     );

//     useEffect(() => {
//       setAddSubTasks(false);
//     }, [task.sub_tasks]);

//     return (
//       <>
//         <Box key={taskId} ref={ref} {...rest}>
//           <Card
//             sx={{
//               m: 2,
//               p: 2,
//               cursor: 'pointer'
//             }}
//             className={clsx({ dragging })}
//             raised={dragging}
//             variant={dragging ? 'elevation' : 'outlined'}
//             onMouseEnter={handleMouseEnter}
//             onMouseLeave={handleMouseLeave}
//           >
//             <Typography onClick={assignTask}>
//               <Stack direction="row" spacing={4}>
//                 <TaskComplete />
//                 <Typography
//                   variant="h4"
//                   gutterBottom
//                   noWrap
//                   style={{ marginLeft: '2px', marginTop: '2px' }}
//                 >
//                   {task.name}
//                 </Typography>
//               </Stack>

//               <Typography
//                 variant="subtitle1"
//                 noWrap
//                 style={{ marginLeft: '2px' }}
//               >
//                 {task?.description}
//               </Typography>

//               {task?.priority?.name && (
//                 <Chip
//                   label={task?.priority?.name}
//                   style={{
//                     backgroundColor: getColorByPriority(task?.priority?.name),
//                     height: '30px',
//                     width: '80px',
//                     color: 'white'
//                   }}
//                 >
//                   {' '}
//                 </Chip>
//               )}

//               {/* action icons */}
//             </Typography>
//             <Box py={1}>
//               {task?.comments.length > 0 && (
//                 <Tooltip placement="top" arrow title={t('Comments')}>
//                   <ButtonWrapper size="small" color="primary">
//                     <CommentTwoToneIcon />
//                     {task?.comments.length}
//                   </ButtonWrapper>
//                 </Tooltip>
//               )}
//               {task?.attachments > 0 && (
//                 <Tooltip placement="top" arrow title={t('File attachments')}>
//                   <ButtonWrapper size="small" color="primary">
//                     <AttachFileTwoToneIcon />
//                     {/* {task.attachments} */}
//                   </ButtonWrapper>
//                 </Tooltip>
//               )}
//               {task?.sub_tasks.length > 0 && (
//                 <Tooltip placement="top" arrow title={t('Subtasks')}>
//                   <ButtonWrapper size="small" color="primary">
//                     <FormatListBulletedTwoToneIcon
//                       onClick={(e) => {
//                         considerMenu(e);
//                       }}
//                     />
//                     {task?.sub_tasks.length}
//                   </ButtonWrapper>
//                 </Tooltip>
//               )}

//               <Menu anchorEl={anchorEl} open={showMenu} onClose={handleClose}>
//                 {task.sub_tasks.map(
//                   (data) =>
//                     data.name && (
//                       <CustomMenuItem key={data.id} data={data} id={data.id} />
//                     )
//                 )}
//                 <Button>+ addSub Tasks</Button>
//               </Menu>
//             </Box>

//             {/* progress_due_date */}

//             <Box onClick={assignTask}>
//               <Typography>
//                 {`due in ${getNumberOfDays(task.due_date)} days`}
//               </Typography>
//               <LinearProgressWrapper
//                 value={getNumberOfDays(task.due_date)}
//                 color="primary"
//                 variant="determinate"
//               />
//             </Box>

//             <Box
//               pt={2}
//               display="flex"
//               alignItems="center"
//               justifyContent="space-between"
//               // position="relative"
//             >
//               <UserSelection
//                 updatedAssigne={updateTaskByID}
//                 assignee={task.assignee}
//                 collaborators={task.collaborators}
//               />

//               {/* calander */}
//               {/* {fixedData ? <PickerWithButtonField
//               onDataChange={updateDate}
//               taskDate={task.due_date ? task.due_date : null}
//               setFixedData={setFixedData}
//             /> : isHover &&
//             <PickerWithButtonField
//               onDataChange={updateDate}
//               taskDate={task.due_date ? task.due_date : null}
//               setFixedData={setFixedData}
//             />} */}

//               <PickerWithButtonField
//                 onDataChange={updateDate}
//                 taskDate={task.due_date ? task.due_date : null}
//               />

//               <SideDrawer
//                 open={isTaskDrawerOpen}
//                 onClose={() => setTaskDrawerOpen(false)}
//                 taskId={taskId}
//                 section={section}
//                 sections={sections}
//                 projectId={projectId}
//                 task={task}
//               />

//               <IconButton
//                 color="inherit"
//                 size="small"
//                 onClick={openMenu}
//                 ref={moreRef}
//               >
//                 <MoreHorizTwoToneIcon fontSize="small" />
//               </IconButton>
//             </Box>
//           </Card>
//         </Box>

//         <Menu
//           disableScrollLock
//           keepMounted
//           anchorEl={moreRef.current}
//           open={onMenuOpen}
//           onClose={closeMenu}
//           anchorOrigin={{
//             vertical: 'center',
//             horizontal: 'center'
//           }}
//           transformOrigin={{
//             vertical: 'center',
//             horizontal: 'center'
//           }}
//         >
//           <ListWrapper
//             sx={{
//               p: 1
//             }}
//             component="nav"
//           >
//             <ListItem button onClick={assignTask}>
//               <VisibilityTwoToneIcon />
//               <ListItemText primary={t('View details')} />
//             </ListItem>

//             <ListItem button>
//               <ArchiveTwoToneIcon />
//               <ListItemText primary={t('Move to archive')} />
//             </ListItem>

//             <ListItem button onClick={() => setRemoveTask(true)}>
//               <DeleteForeverTwoToneIcon />
//               <ListItemText primary={t('Delete')} />
//             </ListItem>
//           </ListWrapper>
//         </Menu>
//       </>
//     );
//   }
// );

// Task.propTypes = {
//   taskId: PropTypes.string.isRequired,
//   dragging: PropTypes.bool.isRequired,
//   index: PropTypes.number,

//   list: PropTypes.object.isRequired
// };

// Task.defaultProps = {
//   dragging: false
// };

// export default Task;
