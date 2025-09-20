// import * as React from 'react';
// import { Box, styled } from '@mui/system';
// import { Input as BaseInput } from '@mui/material';
// import MenuItem from '@mui/material/MenuItem';
// import FormControl from '@mui/material/FormControl';
// import Select from '@mui/material/Select';

// const Input = React.forwardRef(function CustomInput(props, ref) {
//   const { slots, ...other } = props;
//   return (
//     <BaseInput
//       slots={{
//         root: InputRoot,
//         input: InputElement,
//         ...slots,
//       }}
//       {...other}
//       ref={ref}
//     />
//   );
// });

// const InputRoot = styled('div')(({ theme }) => `
//   font-family: 'IBM Plex Sans', sans-serif;
//   font-weight: 400;
//   border-radius: 8px;
//   box-shadow: 0px 2px 4px ${theme.palette.mode === 'dark' ? 'rgba(0,0,0, 0.5)' : 'rgba(0,0,0, 0.05)'};
//   display: flex;
//   align-items: center;
//   justify-content: center;

//   // firefox
//   &:focus-visible {
//     outline: 0;
//   }
// `);

// const InputElement = styled('input')(({ theme }) => ({
//   fontSize: '0.875rem',
//   fontFamily: 'inherit',
//   fontWeight: 400,
//   lineHeight: 1.5,
//   width: '100px', // Set width to auto
//   flex: 1, // Allow the input to grow based on content
//   borderRadius: 8,
//   background: 'inherit',
//   border: 'none',
//   borderRadius: 'inherit',
//   outline: 0,
//   cursor: "pointer",
//   transition: 'background-color 0.2s ease', // Add transition for smooth effect
//   '&:hover': {
//     backgroundColor: '#808080b3', // Change background color on hover
//   },
// }));



// const IconButton = styled('button')(({ theme }) => `
//   display: inline-flex;
//   align-items: center;
//   justify-content: center;
//   border: none;
//   background: inherit;
//   cursor: pointer;
// `);



// function SelectProject({ section, sections, onSectionChange }) {


//   const handleOption = (option) => {
//     onSectionChange(option)
//   };




//   return (
//     <FormControl variant="standard" sx={{ m: 1, minWidth: 180 }}>

//       <Select
//         labelId="demo-simple-select-label"
//         id="demo-simple-select"
//         value={section.id}
//         label="Section Name"
//         autoWidth
//         onChange={(e) => { handleOption(e.target.value) }}
//       >
//         {sections.map(section => <MenuItem value={section.id}>{section.name}</MenuItem>)}
//       </Select>
//     </FormControl>
//   );
// }

// export default SelectProject;
