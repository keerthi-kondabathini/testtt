import {
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select
} from '@mui/material';
import React from 'react';

const SelectFieldComponent = ({
  fieldName,
  values,
  // handleChange,
  setFieldValue,
  enumValues,
  errors,
  touched,
  handleBlur
}) => {
  // console.log(values, fieldName);
  return (
    <>
      <Grid item xs={12} md={6}>
        <FormControl
          fullWidth
          error={Boolean(touched[fieldName] && errors[fieldName])}
        >
          <InputLabel id={fieldName}>{fieldName}</InputLabel>
          {enumValues.length > 0 ? (
            <Select
              labelId={fieldName}
              name={fieldName}
              label={fieldName}
              onBlur={handleBlur}
              value={values[fieldName]}
              onChange={(e) => setFieldValue(fieldName, e.target.value)}
            >
              {enumValues.map((enumValue, index) => (
                <MenuItem key={`${index}_${enumValue}`} value={enumValue}>
                  {enumValue}
                </MenuItem>
              ))}
            </Select>
          ) : (
            <Select
              labelId={fieldName}
              name={fieldName}
              label={fieldName}
              onBlur={handleBlur}
              value={
                values[fieldName] ? 'yes' : values[fieldName] !== '' ? 'no' : ''
              }
              onChange={
                (e) =>
                  setFieldValue(
                    fieldName,
                    e.target.value === 'yes' ? true : false
                  )
                // handleChange(e.target.value === 'yes' ? true : false)
              }
            >
              <MenuItem value="yes">Yes</MenuItem>
              <MenuItem value="no">No</MenuItem>
            </Select>
          )}
          {touched[fieldName] && errors[fieldName] && (
            <FormHelperText>{errors[fieldName]}</FormHelperText>
          )}
        </FormControl>
      </Grid>
    </>
  );
};

export default SelectFieldComponent;

// import {
//   FormControl,
//   FormHelperText,
//   Grid,
//   InputLabel,
//   MenuItem,
//   Select
// } from '@mui/material';
// import React from 'react';

// const SelectFieldComponent = ({
//   fieldName,
//   values,
//   handleChange,
//   enumValues,
//   errors,
//   touched,
//   handleBlur
// }) => {
//   // console.log(values, fieldName);
//   return (
//     <>
//       <Grid item xs={12} md={6}>
//         <FormControl
//           fullWidth
//           error={Boolean(touched[fieldName] && errors[fieldName])}
//         >
//           <InputLabel id={fieldName}>{fieldName}</InputLabel>
//           {enumValues.length > 0 ? (
//             <Select
//               labelId={fieldName}
//               name={fieldName}
//               label={fieldName}
//               onBlur={handleBlur}
//               value={values[fieldName]}
//               onChange={(e) => handleChange(e.target.value)}
//             >
//               {enumValues.map((enumValue, index) => (
//                 <MenuItem key={`${index}_${enumValue}`} value={enumValue}>
//                   {enumValue}
//                 </MenuItem>
//               ))}
//             </Select>
//           ) : (
//             <Select
//               labelId={fieldName}
//               name={fieldName}
//               label={fieldName}
//               onBlur={handleBlur}
//               value={
//                 values[fieldName] ? 'yes' : values[fieldName] !== '' ? 'no' : ''
//               }
//               onChange={(e) =>
//                 handleChange(e.target.value === 'yes' ? true : false)
//               }
//             >
//               <MenuItem value="yes">Yes</MenuItem>
//               <MenuItem value="no">No</MenuItem>
//             </Select>
//           )}
//           {touched[fieldName] && errors[fieldName] && (
//             <FormHelperText>{errors[fieldName]}</FormHelperText>
//           )}
//         </FormControl>
//       </Grid>
//     </>
//   );
// };

// export default SelectFieldComponent;
