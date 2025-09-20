// import { useState, useEffect } from 'react';

// import { useSnackbar } from 'notistack';
// import { Droppable, Draggable } from 'react-beautiful-dnd';
// import {
//   Box,
//   ClickAwayListener,
//   Button,
//   IconButton,
//   Tooltip,
//   Card,
//   Zoom,
//   TextField,
//   Typography,
//   styled,
//   Drawer,
//   LinearProgress,
//   Skeleton,
//   Stack,
//   Chip,
//   Avatar
// } from '@mui/material';
// import { useFormik } from 'formik';
// import { useDispatch, useSelector } from 'src/store';
// import { updateList } from 'src/slices/projects_board';
// import Task from './Task';
// import Label from 'src/components/Label';
// import { useTranslation } from 'react-i18next';
// import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
// import AddTwoToneIcon from '@mui/icons-material/AddTwoTone';
// import { Axios } from '../../services/axios';
// import { status } from 'nprogress';
// import { createTasks, getTasks } from 'src/slices/projectSlice';
// import SideDrawer from './components/SideDrawer';
// import { cleanMessageLog } from 'src/slices/projectSlice';
// import TaskComplete from './components/TaskComplete';
// import UserSelection from './components/UserSelection';
// import MoreHorizTwoToneIcon from '@mui/icons-material/MoreHorizTwoTone';
// import { useTheme } from '@emotion/react';
// import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
// import CommentTwoToneIcon from '@mui/icons-material/CommentTwoTone';
// import AttachFileTwoToneIcon from '@mui/icons-material/AttachFileTwoTone';
// import FormatListBulletedTwoToneIcon from '@mui/icons-material/FormatListBulletedTwoTone';
// import PickerWithButtonField from './components/Date';

// const ListColumnWrapper = styled(Card)(
//   ({ theme }) => `
//       width: 340px;
//       min-width: 340px;
//       margin-right: ${theme.spacing(3)};
//       border-top-width: 8px;
//       border-top-style: solid;
//   `
// );

// const IconButtonEdit = styled(IconButton)(
//   ({ theme }) => `
//       margin-right: ${theme.spacing(0.5)};
//       padding: ${theme.spacing(0.4)};

//       .MuiSvgIcon-root {
//         font-size: ${theme.typography.pxToRem(17)};
//         color: ${theme.colors.primary.main};
//       }
//   `
// );

// const ButtonAdd = styled(Button)(
//   ({ theme }) => `
//       background-color: ${theme.colors.alpha.black[10]};
//       padding: ${theme.spacing(1)};
//   `
// );

// const listSelector = (state, listId) => {
//   const { lists } = state.projectsBoard;
//   return lists.byId[listId];
// };

// const ProjectSection = ({ section, sections, projectId }) => {
//   const { t } = useTranslation();
//   const dispatch = useDispatch();
//   const { enqueueSnackbar } = useSnackbar();
//   const [name, setName] = useState(section.name);
//   const [isRenaming, setRename] = useState(false);
//   const [showCard, setshowCard] = useState(false);
//   const [sectionId, setSectionId] = useState(); //add task , section Id
//   const [fetchAgain, setFetchAgain] = useState(false);
//   const [newTask, setNewTask] = useState(null); //Adding new task
//   let { tasks } = useSelector((state) => state.projectReducer);
//   let parentTasks = tasks?.filter((data) => data.is_sub_task == false);
//   const { taskLoading } = useSelector((state) => state.projectReducer);
//   const theme = useTheme();

//   const handleChange = (event) => {
//     event.persist();
//     setName(event.target.value);
//   };

//   const handleRenameInit = () => {
//     setRename(true);
//   };

//   const handleRename = async () => {
//     try {
//       if (!name) {
//         setName(section.name);
//         setRename(false);
//         return;
//       }

//       const update = { name };

//       setRename(false);
//       // await dispatch(updateList(section.id, update));
//       enqueueSnackbar(t('The project board has been successfully updated'), {
//         variant: 'success',
//         anchorOrigin: {
//           vertical: 'bottom',
//           horizontal: 'center'
//         },
//         TransitionComponent: Zoom
//       });
//     } catch (err) {
//       console.error(err);
//       enqueueSnackbar(t('There was an error, try again later'), {
//         variant: 'error',
//         anchorOrigin: {
//           vertical: 'bottom',
//           horizontal: 'center'
//         },
//         TransitionComponent: Zoom
//       });
//     }
//   };

//   function handleClick(sectionsId) {
//     setshowCard(true);
//     setSectionId(sectionsId);
//   }

//   function closeBox() {
//     setshowCard(false);
//   }

//   function checkData(data) {
//     // console.log(data, "from selectProject")
//     setFetchAgain(data); // true
//   }

//   function handleNewTaskEnter(e) {
//     if (e.key === 'Enter') {
//       if (newTask) {
//         let data = {
//           name: newTask,
//           section: section.id,
//           project: projectId
//         };
//         dispatch(createTasks(data));
//         cleanMessageLog();
//         setNewTask(null);
//         closeBox();
//       }
//     }
//   }
//   const ButtonWrapper = styled(Button)(
//     ({ theme }) => `
//         padding: ${theme.spacing(0.5)} ${theme.spacing(1)};
//         min-width: 32px;
  
//         .MuiSvgIcon-root {
//           color: ${theme.colors.alpha.black[30]};
//           margin-right: ${theme.spacing(1)};
//         }
  
//         &:hover {
//           .MuiSvgIcon-root {
//             color: ${theme.colors.primary.main};
//           }
//         }
//   `
//   );
//   const LinearProgressWrapper = styled(LinearProgress)(
//     ({ theme }) => `
//         flex-grow: 1;
//         height: 8px;
//         background-color: ${theme.colors.alpha.black[10]};
  
//         .MuiLinearProgress-barColorPrimary {
//           background-color: ${theme.colors.primary.main};
//           border-top-right-radius: ${theme.general.borderRadius};
//           border-bottom-right-radius: ${theme.general.borderRadius};
//         }
//   `
//   );

//   return (
//     <ListColumnWrapper
//       sx={
//         {
//           // borderColor: list.color
//         }
//       }
//     >
//       <Box
//         px={2}
//         pt={2}
//         display="flex"
//         justifyContent="space-between"
//         alignItems="center"
//       >
//         {isRenaming ? (
//           <ClickAwayListener onClickAway={handleRename}>
//             <TextField
//               value={name}
//               size="small"
//               onBlur={handleRename}
//               onChange={handleChange}
//               variant="outlined"
//               margin="dense"
//             />
//           </ClickAwayListener>
//         ) : (
//           <Typography color="inherit" variant="h3" onClick={handleRenameInit}>
//             {section.name}
//           </Typography>
//         )}

//         <Box display="flex" alignItems="center">
//           <Tooltip arrow placement="top" title={t('Rename')}>
//             <IconButtonEdit onClick={handleRenameInit}>
//               <EditTwoToneIcon />
//             </IconButtonEdit>
//           </Tooltip>
//           <Label color="primary">
//             <b>{9}</b>
//           </Label>
//         </Box>
//       </Box>

//       <Box px={2} pt={2}>
//         <Tooltip placement="top" arrow title={t('Add new task')}>
//           <ButtonAdd
//             size="small"
//             color="secondary"
//             fullWidth
//             onClick={() => {
//               handleClick(section.id);
//             }}
//           >
//             <AddTwoToneIcon fontSize="small" />
//           </ButtonAdd>
//         </Tooltip>
//       </Box>

//       {/* {tasks.length === 0 && (
//         <Box p={4} textAlign="center">
//           <Typography variant="subtitle2">
//             {t('Drag tasks here to assign them to this board')}
//           </Typography>
//         </Box>
//       )} */}
//       <Droppable droppableId={section.id}>
//         {(provided) => (
//           <Box
//             sx={{
//               minHeight: 260
//             }}
//             ref={provided.innerRef}
//           >
//             <>
//               {showCard && (
//                 <ClickAwayListener onClickAway={closeBox}>
//                   <Box>
//                     <Card
//                       sx={{
//                         m: 2,
//                         p: 2,
//                         cursor: 'pointer'
//                       }}
//                     >
//                       <TextField
//                         id="input-with-icon-adornment"
//                         variant="standard"
//                         placeholder="Please enter text"
//                         value={newTask}
//                         onChange={(e) => setNewTask(e.target.value)}
//                         onKeyDown={handleNewTaskEnter}
//                         InputProps={{
//                           startAdornment: <TaskComplete />,
//                           disableUnderline: true,
//                           sx: {
//                             '& input': {
//                               color: 'black',
//                               caretColor: 'black'
//                             }
//                           },
//                           onClick: (e) => e.stopPropagation()
//                         }}
//                       />

//                       <Box
//                         pt={2}
//                         display="flex"
//                         alignItems="center"
//                         justifyContent="space-between"
//                       >
//                         <UserSelection />
//                         <IconButton color="inherit" size="small">
//                           <MoreHorizTwoToneIcon fontSize="small" />
//                         </IconButton>
//                       </Box>
//                     </Card>
//                   </Box>
//                 </ClickAwayListener>
//               )}
//             </>
//             {taskLoading ? (
//               <>
//                 <Box>
//                   <Card
//                     sx={{
//                       m: 2,
//                       p: 2
//                     }}
//                   >
//                     <Box>
//                       <Box style={{ display: 'flex' }}>
//                         <Skeleton variant="circular">
//                           <Avatar></Avatar>
//                         </Skeleton>
//                         <Skeleton
//                           variant="text"
//                           width="100%"
//                           style={{ marginLeft: '2px' }}
//                         ></Skeleton>
//                       </Box>

//                       <Skeleton variant="text" width="30%">
//                         <Typography>.</Typography>
//                       </Skeleton>

//                       <Skeleton
//                         variant="text"
//                         style={{
//                           height: '40px',
//                           width: '80px'
//                         }}
//                       ></Skeleton>
//                     </Box>

//                     <Box
//                       display="flex"
//                       alignItems="center"
//                       justifyContent="space-between"
//                     >
//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>

//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>
//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>
//                     </Box>

//                     <Box>
//                       <Skeleton variant="text" width="30%">
//                         <Typography>.</Typography>
//                       </Skeleton>
//                       <Skeleton variant="text" width="100%"></Skeleton>
//                     </Box>

//                     <Box
//                       pt={2}
//                       display="flex"
//                       alignItems="center"
//                       justifyContent="space-between"
//                     >
//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>

//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>
//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>
//                     </Box>
//                   </Card>
//                 </Box>
//                 <Box>
//                   <Card
//                     sx={{
//                       m: 2,
//                       p: 2
//                     }}
//                   >
//                     <Box>
//                       <Box style={{ display: 'flex' }}>
//                         <Skeleton variant="circular">
//                           <Avatar></Avatar>
//                         </Skeleton>
//                         <Skeleton
//                           variant="text"
//                           width="100%"
//                           style={{ marginLeft: '2px' }}
//                         ></Skeleton>
//                       </Box>

//                       <Skeleton variant="text" width="30%">
//                         <Typography>.</Typography>
//                       </Skeleton>

//                       <Skeleton
//                         variant="text"
//                         style={{
//                           height: '40px',
//                           width: '80px'
//                         }}
//                       ></Skeleton>
//                     </Box>

//                     <Box
//                       display="flex"
//                       alignItems="center"
//                       justifyContent="space-between"
//                     >
//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>

//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>
//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>
//                     </Box>

//                     <Box>
//                       <Skeleton variant="text" width="30%">
//                         <Typography>.</Typography>
//                       </Skeleton>
//                       <Skeleton variant="text" width="100%"></Skeleton>
//                     </Box>

//                     <Box
//                       pt={2}
//                       display="flex"
//                       alignItems="center"
//                       justifyContent="space-between"
//                     >
//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>

//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>
//                       <Skeleton variant="circular">
//                         <Avatar></Avatar>
//                       </Skeleton>
//                     </Box>
//                   </Card>
//                 </Box>
//               </>
//             ) : (
//               parentTasks
//                 ?.filter((t) => t.section === section.id)
//                 .map((task, index) => (
//                   <Draggable draggableId={task.id} index={index} key={task.id}>
//                     {(provided, snapshot) => (
//                       <Task
//                         task={task}
//                         taskId={task.id}
//                         dragging={snapshot.isDragging}
//                         checkData={checkData}
//                         index={index}
//                         key={task.id}
//                         showCard={showCard}
//                         closeBox={closeBox}
//                         // list={tasks}
//                         projectId={projectId}
//                         sections={sections}
//                         section={section}
//                         ref={provided?.innerRef}
//                         style={{ ...provided.draggableProps.style }}
//                         {...provided.draggableProps}
//                         {...provided.dragHandleProps}
//                       />
//                     )}
//                   </Draggable>
//                 ))
//             )}

//             {provided.placeholder}
//           </Box>
//         )}
//       </Droppable>
//       <Box px={2} pb={2}>
//         <Tooltip placement="top" arrow title={t('Add new task')}>
//           <ButtonAdd
//             size="small"
//             color="secondary"
//             fullWidth
//             onClick={() => handleClick(section.id)}
//           >
//             <AddTwoToneIcon fontSize="small" />
//           </ButtonAdd>
//         </Tooltip>
//       </Box>
//     </ListColumnWrapper>
//   );
// };

// export default ProjectSection;
