// import * as React from 'react';
// import { useState, useEffect } from 'react';
// import {
//   List,
//   Chip,
//   InputAdornment,
//   IconButton,
//   ClickAwayListener
// } from '@mui/material';

// import { Axios } from '../../../services/axios';
// import { useAutocomplete } from '@mui/base';
// import { styled } from '@mui/system';
// import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
// import { useDispatch, useSelector } from 'react-redux';
// import { useTheme } from '@emotion/react';
// import Visibility from '@mui/icons-material/Visibility';
// import { Box } from '@mui/system';
// import { Input as BaseInput } from '@mui/material';

// function SelectProject({ section, sections, taskId }) {
//   const Input = React.forwardRef(function CustomInput(props, ref) {
//     const { slots, ...other } = props;
//     return (
//       <BaseInput
//         slots={{
//           // root: InputRoot,
//           input: InputElement,
//           ...slots
//         }}
//         {...other}
//         ref={ref}
//       />
//     );
//   });

//   const InputAdornments = () => {
//     return (
//       <Box
//         sx={{
//           display: 'flex',
//           flexDirection: { xs: 'column', sm: 'row' },
//           gap: 2
//         }}
//       >
//         <Input
//           endAdornment={
//             <InputAdornment>
//               <IconButton size="small">
//                 <Visibility fontSize="small" />
//               </IconButton>
//             </InputAdornment>
//           }
//         />
//       </Box>
//     );
//   };

//   const InputRoot = styled('div')(
//     ({ theme }) => `
//     font-family: 'IBM Plex Sans', sans-serif;
//     font-weight: 400;
//     border-radius: 8px;
//     box-shadow: 0px 2px 4px ${
//       theme.palette.mode === 'dark' ? 'rgba(0,0,0, 0.5)' : 'rgba(0,0,0, 0.05)'
//     };
//     display: flex;
//     align-items: center;
//     justify-content: center;
  
//     // firefox
//     &:focus-visible {
//       outline: 0;
//     }
//   `
//   );

//   const InputElement = styled('input')(
//     ({ theme }) => `
//     font-size: 0.875rem;
//     font-family: inherit;
//     font-weight: 400;
//     line-height: 1.5;
//     flex-grow: 1;
  
//     background: inherit;
//     border: none;
//     border-radius: inherit;
//     padding: 8px 12px;
//     outline: 0;
//   `
//   );

//   const IconButton = styled('button')(
//     ({ theme }) => `
//     display: inline-flex;
//     align-items: center;
//     justify-content: center;
//     border: none;
//     background: inherit;
//     cursor: pointer;
//   `
//   );

//   const InputAdornment = styled('div')`
//     margin: 8px;
//     display: inline-flex;
//     align-items: center;
//     justify-content: center;
//   `;

//   const [renderData, setRenderData] = useState(section.name);

//   function handleOption(option) {
//     setRenderData(option.name);
//     updateTaskByID({ section: option.id });
//     // console.log(option, "option")
//   }

//   const updateTaskByID = async (update) => {
//     try {
//       let { data } = await Axios.put(`/project_tasks/update/${taskId}`, update);
//       if (data.status == 'SUCCESS') {
//         // console.log('updated');
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const Listbox = styled('ul')(({ theme }) => ({
//     // width: 200,
//     margin: 0,
//     padding: 0,
//     zIndex: 1,
//     position: 'absolute',
//     listStyle: 'none',
//     backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#000',
//     overflow: 'auto',
//     maxHeight: 400,
//     border: '1px solid rgba(0,0,0,.25)',
//     '& li.Mui-focused': {
//       backgroundColor: '#4a8df6',
//       color: 'white',
//       cursor: 'pointer'
//     },
//     '& li:active': {
//       backgroundColor: '#2977f5',
//       color: 'white'
//     }
//   }));

//   // useEffect(() => {
//   //   // console.log('renderData', renderData);
//   // }, [section.name]);

//   function UseAutocomplete() {
//     const {
//       getRootProps,
//       getInputProps,
//       getListboxProps,
//       getOptionProps,
//       groupedOptions
//     } = useAutocomplete({
//       id: 'use-autocomplete-demo',
//       options: sections,
//       getOptionLabel: (option) => option.name
//     });

//     return (
//       <>
//         <div>
//           <div
//             {...getRootProps()}
//             style={{
//               display: 'flex',
//               alignItems: 'center'
//             }}
//           >
//             <InputAdornments {...getInputProps()} value={renderData} />
//             {/* <Input {...getInputProps()}
//               value={renderData}
//             /> */}
//             {/* <ArrowDropDownIcon /> */}
//           </div>
//           {groupedOptions.length > 0 ? (
//             <ClickAwayListener onClickAway={() => setShow(false)}>
//               <Listbox {...getListboxProps()}>
//                 {groupedOptions.map((option, index) => (
//                   <li
//                     {...getOptionProps({ option, index })}
//                     onClick={() => handleOption(option)}
//                     key={option.id}
//                   >
//                     {option.name}
//                   </li>
//                 ))}
//               </Listbox>
//             </ClickAwayListener>
//           ) : null}
//         </div>
//       </>
//     );
//   }

//   return (
//     <Chip
//       label={<UseAutocomplete />}
//       style={{ marginLeft: '30px', marginBottom: '3px', height: '35px' }}
//     />
//   );
// }

// export default SelectProject;
