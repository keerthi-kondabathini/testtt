// import React, { useEffect, useState } from 'react';
// import Checkbox from '@mui/material/Checkbox';
// import TextField from '@mui/material/TextField';
// import Autocomplete from '@mui/material/Autocomplete';
// import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
// import CheckBoxIcon from '@mui/icons-material/CheckBox';
// import AddIcon from '@mui/icons-material/Add';

// import { Axios } from '../../../services/axios';
// import { Tooltip, Menu, IconButton } from '@mui/material';

// const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
// const checkedIcon = <CheckBoxIcon fontSize="small" />;

// function Collaborators({ updateCollabrators }) {
//   const [getUserOptions, setGetUserOptions] = useState([]); //User search options
//   const [initialRender, setInitialRender] = useState(false); //Initial 5 render
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [collabrators, setCollabrators] = useState(new Set());
//   const [selectedValue, setSelectedValue] = useState([]);
//   const open = Boolean(anchorEl);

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
//     } else {
//       console.log('options not got');
//     }
//   }

//   function handleEnter(event) {
//     if (event == 'Enter') {
//       setAnchorEl(null);
//       // console.log("entered")
//     }
//   }

//   async function InitialUser() {
//     try {
//       let response = await Axios.post('/user/list', {
//         options: { limit: 5 }
//       });
//       let users = response?.data?.data?.data;
//       setGetUserOptions(users);
//       //   console.log(getUserOptions, 'getUserOptions');
//     } catch (error) {
//       console.log('users', error);
//     }
//   }

//   useEffect(() => {
//     if (initialRender) {
//       InitialUser();
//     }
//   }, [initialRender]);

//   async function fetchUsers(user) {
//     try {
//       let response = await Axios.post('/user/list', {
//         query: { username: { $regex: user } },
//         options: { limit: 5 }
//       });
//       let users = response?.data?.data?.data;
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
//     if (collabrators.size > 0) {
//       let selectedUserId = [...collabrators];
//       //   console.log(selectedUserId, 'collabrators');
//       updateCollabrators(selectedUserId);
//       setCollabrators(null);
//     }
//   };

//   return (
//     <>
//       {' '}
//       <IconButton
//         onClick={handleClickUserAvatar}
//         size="small"
//         sx={{ ml: 2 }}
//         aria-controls={open ? 'account-menu' : undefined}
//         aria-haspopup="true"
//         aria-expanded={open ? 'true' : undefined}
//       >
//         <Tooltip arrow placement="top" title="add Collaborators">
//           <AddIcon
//             style={{ cursor: 'pointer' }}
//             onClick={(e) => {
//               setInitialRender(true);
//             }}
//           ></AddIcon>
//         </Tooltip>
//       </IconButton>
//       <Menu
//         anchorEl={anchorEl}
//         id="account-menu"
//         open={open}
//         onClose={handleCloseUserAvatar}
//         onKeyDown={handleEnter}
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
//           multiple
//           id="checkboxes-tags-demo"
//           options={getUserData()} 
//           disableCloseOnSelect
//           getOptionLabel={(option) => option.label} //.name
//           onChange={(e, selecteduser) => {
//             let uniqueCollaborator = new Set(collabrators);
//             selecteduser?.map((data) => uniqueCollaborator.add(data.id));
//             // {
//             //   //   console.log(selecteduser, 'selectedUser');
//             // }
//             setCollabrators(uniqueCollaborator);
//             setSelectedValue(selecteduser);
//           }}
//           value={selectedValue}
//           renderOption={(props, option, { selected }) => (
//             <li {...props}>
//               <Checkbox
//                 icon={icon}
//                 checkedIcon={checkedIcon}
//                 style={{ marginRight: 8 }}
//                 checked={selectedValue.some((item) => item.id === option.id)}
//               />
//               {option.label}
//             </li>
//           )}
//           onInputChange={(event, newValue) => {
//             fetchUsers(newValue);
//           }}
//           style={{ width: 500 }}
//           renderInput={(params) => (
//             <TextField
//               {...params}
//               label="add Collaborators"
//               placeholder="Favorites"
//             />
//           )}
//         />
//       </Menu>
//     </>
//   );
// }

// export default Collaborators;
