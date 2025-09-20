// import React, { useEffect, useState } from 'react';
// import { Axios } from '../../../services/axios';
// import Autocomplete from '@mui/material/Autocomplete';
// import {
//   TextField,
//   AvatarGroup,
//   Avatar,
//   Tooltip,
//   Menu,
// } from '@mui/material';

// export default function UserSelection({
//   updatedAssigne,
//   assignee,
//   collaborators,
//   insideDrawer,
//   id
// }) {
//   const [getUserOptions, setGetUserOptions] = useState([]); //User search options
//   const [initialRender, setInitialRender] = useState(false); //Initial 5 render
//   const [anchorEl, setAnchorEl] = useState(null);
//   const open = Boolean(anchorEl);

//   function getColor(char) {
//     const charCode = char.charCodeAt(0); // Get the character code
//     const red = (charCode * 997) % 256;
//     const green = (charCode * 977) % 256;
//     const blue = (charCode * 967) % 256;
//     const color = `rgb(${red}, ${green}, ${blue})`;
//     return color;
//   }

//   function handleEnter(event) {
//     if (event == 'Enter') {
//       setAnchorEl(null);
//     }
//   }

//   async function InitialUser() {
//     try {
//       let response = await Axios.post('/user/list', {
//         options: { limit: 5 }
//       });
//       // console.log(response, "response")
//       let users = response.data.data.data;
//       setGetUserOptions(users);
//       // console.log(users, "initialUser");
//     } catch (error) {
//       console.log('users', error);
//     }
//   }

//   useEffect(() => {
//     if (initialRender) {
//       InitialUser();
//     }
//   }, [initialRender]);

//   function getUserData() {
//     if (getUserOptions) {
//       let users = getUserOptions.map((data) => {
//         let option = {
//           label: data.username,
//           email: data.email,
//           id: data.id
//         };
//         return option;
//       });
//       return users;
//     }
//   }

//   async function fetchUsers(user) {
//     try {
//       let response = await Axios.post('/user/list', {
//         query: { username: { $regex: user } },
//         options: { limit: 5 }
//       });
//       let users = response.data.data.data;
//       setGetUserOptions(users);
//     } catch (error) {
//       console.log('users', error);
//     }
//   }

//   const handleClickUserAvatar = (event) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleCloseUserAvatar = () => {
//     setAnchorEl(null);
//   };

//   return (
//     <>
//       {assignee?.id === undefined ? (
//         <>
//           <AvatarGroup>
//             <Tooltip arrow placement="top" title="Assign this task">
//               <Avatar
//                 sx={{ width: 30, height: 30, cursor: 'pointer' }}
//                 color="primary"
//                 onClick={(e) => {
//                   handleClickUserAvatar(e);
//                   setInitialRender(true);
//                 }}
//                 aria-controls={open ? 'account-menu' : undefined}
//                 aria-haspopup="true"
//                 aria-expanded={open ? 'true' : undefined}
//               />
//             </Tooltip>
//           </AvatarGroup>
//         </>
//       ) : (
//         <>
//           {insideDrawer ? (
//             <>
//               <Tooltip arrow placement="top" title={assignee?.username}>
//                 <Avatar
//                   style={{
//                     cursor: 'pointer',
//                     height: '30px',
//                     width: '30px',
//                     backgroundColor: getColor(assignee?.username?.charAt(0)),
//                     color: 'white'
//                   }}
//                   onClick={(e) => {
//                     handleClickUserAvatar(e);
//                     setInitialRender(true);
//                   }}
//                   aria-controls={open ? 'account-menu' : undefined}
//                   aria-haspopup="true"
//                   aria-expanded={open ? 'true' : undefined}
//                 >
//                   {assignee?.username?.charAt(0)}
//                 </Avatar>
//               </Tooltip>

//               {collaborators?.map((data) => (
//                 <Tooltip
//                   arrow
//                   placement="top"
//                   key={data?.id}
//                   title={data?.username}
//                 >
//                   <Avatar
//                     style={{
//                       cursor: 'pointer',
//                       height: '30px',
//                       width: '30px',
//                       backgroundColor: getColor(data?.username?.charAt(0)),
//                       color: 'white',
//                       marginLeft: '2px'
//                     }}
//                   >
//                     {data?.username?.charAt(0)}
//                   </Avatar>
//                 </Tooltip>
//               ))}
//             </>
//           ) : (
//             <>
//               <AvatarGroup max={3}>
//                 <Tooltip
//                   arrow
//                   placement="top"
//                   key={assignee?.id}
//                   title={assignee?.username}
//                 >
//                   <Avatar
//                     style={{
//                       cursor: 'pointer',
//                       height: '30px',
//                       width: '30px',
//                       backgroundColor: getColor(assignee?.username?.charAt(0)),
//                       color: 'white'
//                     }}
//                     onClick={(e) => {
//                       handleClickUserAvatar(e);
//                       setInitialRender(true);
//                     }}
//                     aria-controls={open ? 'account-menu' : undefined}
//                     aria-haspopup="true"
//                     aria-expanded={open ? 'true' : undefined}
//                   >
//                     {assignee?.username?.charAt(0)}
//                   </Avatar>
//                 </Tooltip>

//                 {collaborators?.map((data) => (
//                   <Tooltip
//                     arrow
//                     placement="top"
//                     key={data?.id}
//                     title={data?.username}
//                   >
//                     <Avatar
//                       style={{
//                         cursor: 'pointer',
//                         height: '30px',
//                         width: '30px',
//                         backgroundColor: getColor(data?.username?.charAt(0)),
//                         color: 'white'
//                       }}
//                       onClick={(e) => {
//                         setInitialRender(true);
//                       }}
//                     >
//                       {data?.username?.charAt(0)}
//                     </Avatar>
//                   </Tooltip>
//                 ))}
//               </AvatarGroup>
//             </>
//           )}
//         </>
//       )}
//       <Menu
//         anchorEl={anchorEl}
//         id="account-menu"
//         open={open}
//         onClose={handleCloseUserAvatar}
//         PaperProps={{
//           elevation: 0,
//           sx: {
//             overflow: 'visible',
//             filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
//             mt: 1.5,
//             '& .MuiAvatar-root': {
//               width: 32,
//               height: 32,
//               ml: -0.5,
//               mr: 1
//             },
//             '&::before': {
//               content: '""',
//               display: 'block',
//               position: 'absolute',
//               top: 0,
//               right: 14,
//               width: 10,
//               height: 10,
//               bgcolor: 'background.paper',
//               transform: 'translateY(-50%) rotate(45deg)',
//               zIndex: 0
//             }
//           }
//         }}
//         transformOrigin={{ horizontal: 'right', vertical: 'top' }}
//         anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
//       >
//         <Autocomplete
//           disablePortal
//           id="combo-box-demo"
//           options={getUserData()}
//           getOptionLabel={(option) => option.label}
//           onKeyDown={handleEnter}
//           onChange={(e, selecteduser) => {
//             if (selecteduser?.id) {
//               if (id) {
//                 updatedAssigne(id, { assignee: selecteduser.id });
//               } else {
//                 updatedAssigne({ assignee: selecteduser.id });
//               }
//             }
//           }}
//           onInputChange={(event, newValue) => {
//             fetchUsers(newValue);
//           }}
//           sx={{ width: 300 }}
//           renderInput={(params) => (
//             <TextField {...params} label="selectUsers" />
//           )}
//           clearOnEscape={false}
//           clearOnBlur={false}
//         />
//       </Menu>
//     </>
//   );
// }
