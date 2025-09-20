import { Grid, TextField } from '@mui/material';
import React from 'react';

const TextFieldComponent = ({
  values,
  fieldName,
  setFieldValue,
  handleBlur,
  errors,
  touched,
  schema
}) => {
  const fieldType =
    schema[fieldName]?.instance === 'Date'
      ? 'date'
      : schema[fieldName]?.instance === 'Number'
      ? 'number'
      : 'text';
  const inputLabelProps = fieldType === 'date' ? { shrink: true } : {};
  return (
    <>
      <Grid item xs={12} md={6}>
        <TextField
          type={fieldType}
          fullWidth
          label={fieldName}
          name={fieldName}
          value={values[fieldName]}
          onBlur={handleBlur}
          InputLabelProps={inputLabelProps}
          onChange={(e) =>
            setFieldValue(
              fieldName,
              fieldType === 'number' ? Number(e.target.value) : e.target.value
            )
          }
          variant="outlined"
          error={Boolean(touched[fieldName] && errors[fieldName])}
          helperText={(touched[fieldName] && errors[fieldName]) || ''}
        />
      </Grid>
    </>
  );
};

export default TextFieldComponent;

// import { Grid, TextField } from '@mui/material';
// import React from 'react';

// const TextFieldComponent = ({
//   values,
//   fieldName,
//   setFieldValue,
//   handleBlur,
//   errors,
//   touched,
//   schema
// }) => {
//   const isNumber = schema[fieldName].instance === 'Number';
//   return (
//     <>
//       <Grid item xs={12} md={6}>
//         <TextField
//           type={isNumber ? 'number' : 'text'}
//           fullWidth
//           label={fieldName}
//           name={fieldName}
//           value={values[fieldName]}
//           onBlur={handleBlur}
//           onChange={(e) =>
//             // handleChange(isNumber ? Number(e.target.value) : e.target.value)
//             setFieldValue(
//               fieldName,
//               isNumber ? Number(e.target.value) : e.target.value
//             )
//           }
//           variant="outlined"
//           error={Boolean(touched[fieldName] && errors[fieldName])}
//           helperText={(touched[fieldName] && errors[fieldName]) || ''}
//         />
//       </Grid>
//     </>
//   );
// };

// export default TextFieldComponent;

// import { Grid, TextField } from '@mui/material';
// import React from 'react';

// const TextFieldComponent = ({
//   values,
//   fieldName,
//   handleChange,
//   handleBlur,
//   errors,
//   touched,
//   schema
// }) => {
//   const isNumber = schema[fieldName].instance === 'Number';
//   return (
//     <>
//       <Grid item xs={12} md={6}>
//         <TextField
//           type={isNumber ? 'number' : 'text'}
//           fullWidth
//           label={fieldName}
//           name={fieldName}
//           value={values[fieldName]}
//           onBlur={handleBlur}
//           onChange={(e) =>
//             handleChange(isNumber ? Number(e.target.value) : e.target.value)
//           }
//           variant="outlined"
//           error={Boolean(touched[fieldName] && errors[fieldName])}
//           helperText={(touched[fieldName] && errors[fieldName]) || ''}
//         />
//       </Grid>
//     </>
//   );
// };

// export default TextFieldComponent;
