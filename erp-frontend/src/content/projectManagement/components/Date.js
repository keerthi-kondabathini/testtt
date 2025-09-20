// import * as React from 'react';
// import { useState, useEffect } from 'react';
// import {
//   Avatar,
//   Chip,
//   Box, // Added Box import for positioning
//   styled
// } from '@mui/material';

// import DateRangeRoundedIcon from '@mui/icons-material/DateRangeRounded';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
// import moment from 'moment';

// let DateWrapper = styled(Box)(
//   ({ theme }) => `
//     .react-datepicker__header {
//         text-align: center;
//         border-top-left-radius: 0.3rem;
//         padding: 18px 0;
//         position: relative;
//         background: white
//     `
// );

// function ButtonDatePicker({ setValue, visible, onClose }) {
//   const [startDate, setStartDate] = React.useState(new Date());
//   const changeDate = (date) => {
//     setValue(date);
//     setStartDate(date);
//     // console.log(startDate, "startDate")
//     onClose(); // Close the DatePicker after date selection
//   };

//   return (
//     <Box
//       display={visible ? 'block' : 'none'} // Show DatePicker if visible is true
//       position="absolute"
//       zIndex={1}
//       backgroundColor="white"
//     >
//       <DateWrapper>
//         <DatePicker
//           selected={startDate}
//           // onChange={onChange}
//           inline
//           onChange={(date) => changeDate(date)}
//         />
//       </DateWrapper>
//     </Box>
//   );
// }

// export default function PickerWithButtonField({
//   onDataChange,
//   taskDate,
//   id,
//   setFixedData
// }) {
//   const [value, setValue] = React.useState(null);
//   const [datepickerVisible, setDatePickerVisible] = useState(false);

//   useEffect(() => {
//     if (value && id) {
//       onDataChange(id, value);
//     } else if (value) {
//       onDataChange(value);
//     }
//   }, [value]);

//   const toggleDatePicker = () => {
//     setDatePickerVisible((prev) => !prev);
//   };

//   if (taskDate) {
//     return (
//       <Box>
//         <Chip
//           label={moment(taskDate).format('DD-MMM')}
//           onClick={toggleDatePicker}
//           sx={{ position: 'relative', cursor: 'pointer' }}
//         />
//         <ButtonDatePicker
//           setValue={setValue}
//           visible={datepickerVisible}
//           onClose={toggleDatePicker}
//         />
//       </Box>
//     );
//   } else {
//     return (
//       <>
//         <Box>
//           <Avatar
//             aria-label="Open Datepicker"
//             onClick={toggleDatePicker} // Toggle DatePicker visibility
//             sx={{
//               cursor: 'pointer',
//               height: '30px',
//               width: '30px',
//               border: '1px dotted',
//               color: 'black',
//               backgroundColor: 'white',
//               position: 'relative'
//             }}
//           >
//             <DateRangeRoundedIcon />
//           </Avatar>
//           <ButtonDatePicker
//             setValue={setValue}
//             visible={datepickerVisible}
//             onClose={toggleDatePicker}
//           />
//         </Box>
//       </>
//     );
//   }
// }
