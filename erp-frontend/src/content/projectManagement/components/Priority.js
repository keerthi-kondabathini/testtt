// import * as React from 'react';
// import Autocomplete from '@mui/material/Autocomplete';
// import { Axios } from '../../../services/axios';
// import { useEffect, useState } from 'react';

// function Priority({ taskId, selectPriority, defaultPriority }) {
//   const [priorityList, setPriorityList] = useState([]);

//   async function taskPriority() {
//     try {
//       let { data } = await Axios.post('/task_priority/list');
//       if (data.status === 'SUCCESS') {
//         setPriorityList(data.data.data);
//         // console.log(data.data.data)
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   function handleSelectedValue(event, value) {
//     //Pass only the id as value.id
//     selectPriority(value.id);
//   }
//   useEffect(() => {
//     taskPriority();
//   }, [taskId]);
//   return (
//     <label>
//       <Autocomplete
//         sx={{
//           display: 'inline-block',
//           border: 'none',
//           '& input': {
//             width: 200,
//             color: (theme) =>
//               theme.palette.getContrastText(theme.palette.background.paper)
//           },
//           '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
//             {
//               borderColor: 'black'
//             }
//         }}
//         id="custom-input-demo"
//         options={priorityList}
//         onChange={handleSelectedValue}
//         getOptionLabel={(option) => option.name}
//         renderInput={(params) => (
//           <>
//             <div ref={params.InputProps.ref}>
//               <input {...params.inputProps} />
//             </div>
//           </>
//         )}
//       />
//     </label>
//   );
// }
// export default Priority;
