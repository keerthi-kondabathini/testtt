// import React, { useState, useEffect, useRef } from 'react';
// import {
//   Box,
//   List,
//   Typography,
//   Drawer,
//   TextField,
//   useTheme,
//   Button,
//   IconButton,
//   Stack,
//   Grid,
//   Skeleton,
//   Avatar,
//   styled
// } from '@mui/material';
// import ClickAwayListener from '@mui/base/ClickAwayListener';
// import UserSelection from './UserSelection';
// import PickerWithButtonField from './Date';
// import { useFormik } from 'formik';
// import Collaborators from './Collaborators';
// import Priority from './Priority';
// import { useDispatch } from 'react-redux';
// import { useSelector } from 'react-redux';
// import {
//   cleanMessageLog,
//   cleanSubTaskMessageLog,
//   createTasks,
//   getSubTask,
//   checkIsTask,
//   addselectedTask,
//   getOneTask
// } from 'src/slices/projectSlice';
// import { updateTask } from 'src/slices/projectSlice';

// import ListItem from '@mui/material/ListItem';
// import ListItemAvatar from '@mui/material/ListItemAvatar';
// import ListItemText from '@mui/material/ListItemText';
// import SelectProject from './SelectProject';
// import Editor from './Editor';
// import TaskComplete from './TaskComplete';
// import NavigateNextIcon from '@mui/icons-material/NavigateNext';
// import CheckIcon from '@mui/icons-material/Check';
// import ThumbUpIcon from '@mui/icons-material/ThumbUp';
// import AttachFileIcon from '@mui/icons-material/AttachFile';
// import SubjectIcon from '@mui/icons-material/Subject';
// import InsertLinkIcon from '@mui/icons-material/InsertLink';

// import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
// import KeyboardTabIcon from '@mui/icons-material/KeyboardTab';
// import { Fullscreen } from '@mui/icons-material';
// import ReactQuill from 'react-quill'; // Import ReactQuill component

// function SideDrawer({
//   open,
//   onClose,
//   taskId,
//   section,
//   sections,
//   projectId,
//   task
// }) {
//   const [editMode, setEditMode] = useState(false); //allow edit  taskname
//   const [logoHover, setLogoHover] = useState(false); //Hovered on name allow border
//   const [fixedData, setFixedData] = useState(false); // allow selected data to represent
//   const { selectedTask } = useSelector((state) => state.projectReducer);
//   const [taskName, setTaskName] = useState(null);
//   const [addSubTasks, setAddSubTasks] = useState(false); //addsub tasks invoke
//   const [newSubTask, setNewSubTask] = useState(null);
//   let { taskDetailsLoading } = useSelector((state) => state.projectReducer);
//   let myElementRef = useRef();

//   let dispatch = useDispatch();

//   //TaskName
//   useEffect(() => {
//     setTaskName(selectedTask?.name);
//   }, [selectedTask]);

//   function getSubTaskById(subTask) {
//     if (subTask) {
//       // console.log(subTask._id, "subTask")
//       dispatch(getOneTask(subTask._id));

//       cleanMessageLog();
//     }
//   }

//   const updateTaskById = (id, update) => {
//     dispatch(updateTask({ taskId: id, update: update }));
//     cleanMessageLog();
//   };

//   function handleLogoHover() {
//     setLogoHover(true);
//   }
//   function handleLogoLeave() {
//     setLogoHover(false);
//   }

//   //Task name
//   function handleTaskName(taskSelected) {
//     // console.log(taskSelected.id, 'taskSelected');
//     setEditMode(false);
//     if (taskName != null) {
//       updateTaskById(taskSelected.id, { name: taskName });
//     }
//   }

//   //Assignee
//   function updatedAssigne(id, update) {
//     updateTaskById(id, update);
//   }

//   //Date
//   function updateDate(id, data) {
//     if (data) {
//       updateTaskById(id, {
//         due_date: data
//       });
//     } else {
//       console.log('error in getting date');
//       return null;
//     }
//   }

//   useEffect(() => {
//     setAddSubTasks(false);
//   }, [selectedTask?.sub_tasks]);

//   //Priority
//   function selectPriority(id) {
//     // console.log(selectedTask.id, 'Priority clicked');
//     updateTaskById(selectedTask.id, { priority: id });
//   }

//   //description
//   function updateDescription(id, update) {
//     updateTaskById(id, { description: update });
//   }

//   //collaborators
//   function updateCollabrators(update) {
//     updateTaskById(selectedTask.id, { $push: { collaborators: update } });
//   }

//   function handleKeySubTask() {
//     if (newSubTask != null) {
//       dispatch(
//         createTasks({
//           name: newSubTask,
//           section: section.id,
//           project: projectId,
//           is_sub_task: true,
//           parentTask: selectedTask.id
//         })
//       );
//       cleanMessageLog();
//       setNewSubTask(null);
//     }
//   }

//   //editor
//   let EditorWrapper = styled(Box)(
//     ({ theme }) => `
//         .ql-editor{
//           min-height:100px;
//         }
//         .ql-toolbar.ql-snow {
//           border-top-left-radius: ${theme.general.borderRadius};
//           border-top-right-radius: ${theme.general.borderRadius};
//         }
        
//         .ql-container.ql-snow{
//           border-bottom-left-radius:${theme.general.borderRadius};
//           border-bottom-right-radius:${theme.general.borderRadius};
//         }
//         `
//   );

//   //modules
//   let modules = {
//     toolbar: [
//       [{ list: 'ordered' }, { list: 'bullet' }],
//       ['bold'],
//       ['italic'],
//       ['link'],
//       ['blockquote'],
//       ['code-block']
//     ]
//   };

//   function submitComment() {
//     if (myElementRef.current) {
//       let quill = myElementRef.current.getEditor();
//       let text = quill.getText();
//       onClose(); // Onsubmit close the drawer
//       updateTaskById(selectedTask.id, {
//         $push: {
//           comments: {
//             comment: text
//           }
//         }
//       });
//     }
//   }

//   return (
//     <Drawer
//       open={open}
//       onClose={onClose}
//       style={{ alignItems: 'center', display: 'flex' }}
//       anchor="right"
//     >
//       <Box
//         style={{
//           width: '100%',
//           padding: '26px 27px',
//           display: 'flex',
//           flexDirection: 'row',
//           justifyContent: 'space-between',
//           borderBottom: '1px gray solid',
//           boxShadow: '0px 4px 4px -2px gray',
//           position: 'sticky',
//           top: 0,
//           backgroundColor: 'white',
//           opacity: 1,
//           zIndex: '1000'
//         }}
//       >
//         {taskDetailsLoading ? (
//           <Skeleton variant="rectangular" width={120} height={36}></Skeleton>
//         ) : (
//           <Button startIcon={<CheckIcon />} variant="outlined">
//             Mark Completed
//           </Button>
//         )}

//         <Box style={{ display: 'flex' }}>
//           {taskDetailsLoading ? (
//             <Skeleton variant="circular" style={{ marginLeft: '2px' }}>
//               <Avatar />
//             </Skeleton>
//           ) : (
//             <IconButton>
//               <ThumbUpIcon />
//             </IconButton>
//           )}
//           {taskDetailsLoading ? (
//             <Skeleton variant="circular" style={{ marginLeft: '2px' }}>
//               <Avatar />
//             </Skeleton>
//           ) : (
//             <IconButton>
//               <AttachFileIcon />
//             </IconButton>
//           )}
//           {taskDetailsLoading ? (
//             <Skeleton variant="circular" style={{ marginLeft: '2px' }}>
//               <Avatar />
//             </Skeleton>
//           ) : (
//             <IconButton>
//               <SubjectIcon />
//             </IconButton>
//           )}

//           {taskDetailsLoading ? (
//             <Skeleton variant="circular" style={{ marginLeft: '2px' }}>
//               <Avatar />
//             </Skeleton>
//           ) : (
//             <IconButton>
//               <InsertLinkIcon />
//             </IconButton>
//           )}

//           {taskDetailsLoading ? (
//             <Skeleton variant="circular" style={{ marginLeft: '2px' }}>
//               <Avatar />
//             </Skeleton>
//           ) : (
//             <IconButton>
//               <Fullscreen />
//             </IconButton>
//           )}
//           {taskDetailsLoading ? (
//             <Skeleton variant="circular" style={{ marginLeft: '2px' }}>
//               <Avatar />
//             </Skeleton>
//           ) : (
//             <IconButton>
//               <MoreHorizIcon />
//             </IconButton>
//           )}
//           {taskDetailsLoading ? (
//             <Skeleton variant="circular" style={{ marginLeft: '2px' }}>
//               <Avatar />
//             </Skeleton>
//           ) : (
//             <IconButton>
//               <KeyboardTabIcon />
//             </IconButton>
//           )}
//         </Box>
//       </Box>

//       <Box p={4} width="700px">
//         {taskDetailsLoading ? (
//           <Skeleton
//             variant="rectangular"
//             height={60}
//             style={{ width: '100%', borderRadius: '10px' }}
//           ></Skeleton>
//         ) : (
//           <Box onMouseEnter={handleLogoHover} onMouseLeave={handleLogoLeave}>
//             <TextField
//               value={taskName}
//               onChange={(e) => setTaskName(e.target.value)}
//               onBlur={() => {
//                 handleTaskName(selectedTask);
//               }}
//               fullWidth
//               inputProps={
//                 logoHover
//                   ? {
//                       input: { cursor: 'pointer' },
//                       style: { fontSize: 25, color: 'black' }
//                     }
//                   : {
//                       border: 'none',
//                       '& fieldset': { border: 'none' },
//                       style: { fontSize: 25, color: 'black' }
//                     }
//               }
//             />
//           </Box>
//         )}

//         <List sx={{ width: '100%', maxWidth: '34%', paddingBottom: '0px' }}>
//           <ListItem
//             sx={{ marginLeft: '0px' }}
//             disableGutters
//             secondaryAction={
//               taskDetailsLoading ? (
//                 <Skeleton variant="circular">
//                   <Avatar />
//                 </Skeleton>
//               ) : (
//                 <UserSelection
//                   updatedAssigne={updatedAssigne}
//                   id={selectedTask.id}
//                   assignee={selectedTask?.assignee}
//                 />
//               )
//             }
//           >
//             {taskDetailsLoading ? (
//               <Skeleton variant="text" width="30%">
//                 <Typography>.</Typography>
//               </Skeleton>
//             ) : (
//               <ListItemText primary={`Assignee:`} />
//             )}
//           </ListItem>

//           <ListItem
//             disableGutters
//             secondaryAction={
//               taskDetailsLoading ? (
//                 <Skeleton variant="circular" style={{ marginTop: '10px' }}>
//                   <Avatar />
//                 </Skeleton>
//               ) : (
//                 <PickerWithButtonField
//                   onDataChange={updateDate}
//                   id={selectedTask.id}
//                   setFixedData={setFixedData}
//                   taskDate={selectedTask?.due_date}
//                 />
//               )
//             }
//           >
//             {taskDetailsLoading ? (
//               <Skeleton variant="text" width="30%">
//                 <Typography>.</Typography>
//               </Skeleton>
//             ) : (
//               <ListItemText primary={`due_date:`} />
//             )}
//           </ListItem>
//         </List>

//         <List
//           sx={{
//             width: '100%',
//             maxWidth: '60%',
//             paddingTop: '0px',
//             display: 'inline-block'
//           }}
//         >
//           <ListItem
//             disableGutters
//             secondaryAction={
//               taskDetailsLoading ? (
//                 <Skeleton
//                   variant="reactangle"
//                   style={{
//                     width: '130px',
//                     height: '20px',
//                     borderRadius: '10px'
//                   }}
//                 ></Skeleton>
//               ) : (
//                 <Priority
//                   taskId={selectedTask.id}
//                   selectPriority={selectPriority}
//                   defaultPriority={selectedTask?.priority?.name}
//                   edge="end"
//                 />
//               )
//             }
//           >
//             {taskDetailsLoading ? (
//               <Skeleton variant="text" width="30%">
//                 <Typography>.</Typography>
//               </Skeleton>
//             ) : (
//               <ListItemText primary={`priority:`} />
//             )}
//           </ListItem>
//         </List>

//         <Box>
//           {taskDetailsLoading ? (
//             <Skeleton variant="text" width="30%">
//               <Typography>.</Typography>
//             </Skeleton>
//           ) : (
//             <Typography variant="h5" style={{ marginLeft: '10px' }}>
//               description
//             </Typography>
//           )}
//           {taskDetailsLoading ? (
//             <Skeleton
//               variant="rectangle"
//               style={{ width: '100%', height: '230px' }}
//             ></Skeleton>
//           ) : (
//             <Editor
//               description={selectedTask?.description}
//               updateDescription={updateDescription}
//               id={selectedTask.id}
//             ></Editor>
//           )}
//         </Box>

//         <Box>
//           {taskDetailsLoading ? (
//             <Skeleton
//               variant="rectangle"
//               style={{ width: '100%', height: '270px', marginTop: '20px' }}
//             ></Skeleton>
//           ) : (
//             selectedTask?.sub_tasks?.map((data, index) => (
//               <React.Fragment key={data.id}>
//                 {data.name && (
//                   <>
//                     <Box
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         cursor: 'pointer',
//                         marginBottom: '2px'
//                       }}
//                     >
//                       <IconButton>
//                         <TaskComplete />
//                       </IconButton>
//                       <Typography variant="h5">{data.name}</Typography>
//                       <Box component="div" style={{ flex: 1 }}></Box>
//                       <Stack direction="row" alignItems="center">
//                         <IconButton>
//                           <UserSelection
//                             updatedAssigne={updatedAssigne}
//                             id={data?.id}
//                             assignee={data?.assignee}
//                           />
//                         </IconButton>
//                         <IconButton>
//                           <PickerWithButtonField
//                             onDataChange={updateDate}
//                             id={data?.id}
//                             setFixedData={setFixedData}
//                             taskDate={data?.due_date}
//                           />
//                         </IconButton>
//                         <IconButton onClick={() => getSubTaskById(data)}>
//                           <NavigateNextIcon />
//                         </IconButton>
//                       </Stack>
//                     </Box>
//                     {index !== task?.sub_tasks.length - 1 && (
//                       <div
//                         style={{
//                           borderBottom: '1px solid #ccc',
//                           margin: '4px 0'
//                         }}
//                       ></div>
//                     )}
//                   </>
//                 )}
//               </React.Fragment>
//             ))
//           )}

//           {addSubTasks && (
//             <TextField
//               autoFocus
//               value={newSubTask}
//               onChange={(event) => setNewSubTask(event.target.value)}
//               onBlur={handleKeySubTask}
//               fullWidth
//               style={{ marginTop: '13px', color: 'black', caretColor: 'black' }}
//               InputProps={{
//                 startAdornment: <TaskComplete />,
//                 endAdornment: (
//                   <>
//                     <PickerWithButtonField />
//                     <NavigateNextIcon />
//                   </>
//                 )
//               }}
//             />
//           )}
//           {taskDetailsLoading ? (
//             <Skeleton
//               variant="rectangular"
//               width={120}
//               height={36}
//               style={{ marginTop: '20px' }}
//             ></Skeleton>
//           ) : (
//             <Button
//               variant="contained"
//               color="primary"
//               style={{ marginTop: '20px' }}
//               onClick={() => {
//                 setAddSubTasks(true);
//               }}
//             >
//               +Add SubTasks
//             </Button>
//           )}

//           <Box style={{ marginLeft: '20px', marginTop: '10px' }}>
//             {taskDetailsLoading ? (
//               <Skeleton
//                 variant="rectangular"
//                 height={60}
//                 style={{
//                   width: '100%',
//                   borderRadius: '10px',
//                   marginTop: '20px'
//                 }}
//               ></Skeleton>
//             ) : (
//               <>
//                 <EditorWrapper>
//                   <ReactQuill
//                     ref={myElementRef}
//                     modules={modules}
//                     placeholder="Add comments..."
//                     theme="snow"
//                   />
//                 </EditorWrapper>
//                 {taskDetailsLoading ? (
//                   <Skeleton
//                     variant="rectangular"
//                     width={120}
//                     height={36}
//                     style={{ marginTop: '10px' }}
//                   ></Skeleton>
//                 ) : (
//                   <Button
//                     color="primary"
//                     variant="contained"
//                     style={{ marginTop: '10px' }}
//                     onClick={submitComment}
//                   >
//                     submit
//                   </Button>
//                 )}
//               </>
//             )}

//             <Stack
//               direction="row"
//               alignItems="center"
//               style={{ marginTop: '30px' }}
//             >
//               {taskDetailsLoading ? (
//                 <Skeleton variant="text" width="10%">
//                   <Typography>.</Typography>
//                 </Skeleton>
//               ) : (
//                 <Typography>collaborators:</Typography>
//               )}

//               {taskDetailsLoading ? (
//                 <Skeleton variant="circular" style={{ marginLeft: '15px' }}>
//                   <Avatar />
//                 </Skeleton>
//               ) : (
//                 <Collaborators updateCollabrators={updateCollabrators} />
//               )}

//               {/* <UserSelection updatedAssigne={updatedAssigne} assignee={selectedTask?.assignee} collaborators={selectedTask?.collaborators} insideDrawer={true} /> */}
//             </Stack>
//           </Box>
//         </Box>
//       </Box>
//     </Drawer>
//   );
// }

// export default SideDrawer;