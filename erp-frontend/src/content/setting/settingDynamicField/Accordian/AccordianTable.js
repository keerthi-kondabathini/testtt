import React, { useState } from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import AddIcon from '@mui/icons-material/Add';

import CloseIcon from '@mui/icons-material/Close';
import { FieldArray } from 'formik';
import CheckAccordianFields from './CheckAccordianFields';

import {
  Box,
  Button,
  Checkbox,
  Chip,
  FormControl,
  IconButton,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
  Switch,
  TextField,
  Tooltip
} from '@mui/material';
import index from 'src/content/dashboards/overview';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250
    }
  }
};

const AccordianTable = ({
  itemTableHeads,
  schema,
  fieldName,
  handleBlur,
  touched,
  errors,
  values,
  setFieldValue,
  position
}) => {
  const [selectdTargetFiledName, setSelectdTargetFiledName1] = useState(null);
  return (
    <>
      {values && (
        <Paper sx={{ width: '100%', overflow: 'hidden' }}>
          <TableContainer sx={{ maxHeight: 340 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  {itemTableHeads?.map((itemTableHead, index) => (
                    <TableCell
                      sx={{ minWidth: 270, textAlign: 'center' }}
                      key={`${fieldName}_header_${index}`}
                    >
                      {itemTableHead}
                    </TableCell>
                  ))}
                  <TableCell></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <FieldArray
                  // name={`values[${index}].itinerary[${idx}].overnight`}
                  name={`data[${position}].condition`}
                  render={({ insert, remove, push }) => (
                    <>
                      {values[fieldName]?.map((conditionItem, innerIndex) => (
                        <TableRow key={`condition_row_${innerIndex}`}>
                          <TableCell>
                            <FormControl
                              fullWidth
                              // error={Boolean(
                              //   touched.conditionItem &&
                              //     touched.conditionItem.name &&
                              //     errors.conditionItem &&
                              //     errors.conditionItem?.name
                              // )}
                            >
                              <InputLabel id={`condition_${innerIndex}_name`}>
                                Condition filed Name
                              </InputLabel>

                              <Select
                                labelId={`condition_${innerIndex}_name`}
                                value={conditionItem?.name}
                                onBlur={handleBlur}
                                name={conditionItem.name}
                                label="Condition filed Name"
                                onChange={(e) => {
                                  // setSelectdSourceFiledName(schema[e.target.value]);
                                  setFieldValue(
                                    `data[${position}].condition[${innerIndex}].name`,
                                    e.target.value
                                  );
                                }}
                                MenuProps={MenuProps}
                              >
                                {schema &&
                                  Object.keys(schema).map((key, index) => (
                                    <MenuItem key={index} value={key}>
                                      {key}
                                    </MenuItem>
                                  ))}
                              </Select>
                              {/* <FormHelperText>
                             {touched.conditionItem &&
                               touched.conditionItem[index]?.name &&
                               errors.conditionItem &&
                               errors.conditionItem[index]?.name}
                           </FormHelperText> */}
                            </FormControl>
                          </TableCell>
                          {/* selectdTargetFiledName?.instance === 'Boolean' */}
                          <TableCell>
                            {true && (
                              <>
                                <FormControl
                                  fullWidth
                                  // error={Boolean(touched[itemTableHead] && errors[itemTableHead])}
                                >
                                  <InputLabel
                                    id={`condition_${innerIndex}_value`}
                                  >
                                    condition Value
                                  </InputLabel>

                                  <Select
                                    labelId={`condition_${innerIndex}_value`}
                                    value={
                                      conditionItem?.value === true
                                        ? 'yes'
                                        : 'no'
                                    }
                                    onBlur={handleBlur}
                                    name={conditionItem.value}
                                    label="condition Value"
                                    onChange={(e) => {
                                      // setSelectdSourceFiledName(schema[e.target.value])
                                      setFieldValue(
                                        `data[${position}].condition[${innerIndex}].value`,
                                        e.target.value === 'yes' ? true : false
                                      );
                                    }}
                                  >
                                    <MenuItem value="yes">Yes</MenuItem>
                                    <MenuItem value="no">No</MenuItem>
                                  </Select>

                                  {/* {touched[fieldName] && errors[fieldName] && (
            <FormHelperText>{errors[fieldName]}</FormHelperText>
          )} */}
                                </FormControl>
                              </>
                            )}
                          </TableCell>

                          {/* {itemTableHeads.map((itemTableHead, innerIndex) => (
                            <CheckAccordianFields
                              key={`${fieldName}_field_${innerIndex}`}
                              handleBlur={handleBlur}
                              touched={touched}
                              dataItem={dataItem}
                              index={index}
                              itemTableHead={itemTableHead}
                              schema={schema}
                              errors={errors}
                              fieldName={fieldName}
                              setFieldValue={setFieldValue}
                            />
                          ))} */}

                          <TableCell>
                            <Tooltip title="Remove Row">
                              <IconButton
                                sx={{ mt: 1 }}
                                color="error"
                                onClick={() => remove(index)}
                              >
                                <CloseIcon size="small" />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow>
                        <TableCell>
                          <Tooltip title="Add Row">
                            <Button
                              type="button"
                              color="primary"
                              variant="contained"
                              onClick={() => {
                                const newItem = itemTableHeads.reduce(
                                  (accumulator, itemTableHead) => {
                                    accumulator[itemTableHead] = '';
                                    return accumulator;
                                  },
                                  {}
                                );

                                push(newItem);
                              }}
                            >
                              <AddIcon />
                            </Button>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    </>
                  )}
                />
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </>
  );
};

export default AccordianTable;

// import * as React from 'react';
// import Paper from '@mui/material/Paper';
// import Table from '@mui/material/Table';
// import TableBody from '@mui/material/TableBody';
// import TableCell from '@mui/material/TableCell';
// import TableContainer from '@mui/material/TableContainer';
// import TableHead from '@mui/material/TableHead';
// import TableRow from '@mui/material/TableRow';
// import AddIcon from '@mui/icons-material/Add';
// import { IconButton, TextField } from '@mui/material';
// import CheckAccordianFields from './CheckAccordianFields';

// const AccordianTable = ({
//   itemTableHeads,
//   schema,
//   handleBlur,
//   handleChange,
//   touched,
//   errors,
//   values,
//   setFieldValue
// }) => {
//   return (
//     // <>
//     <Paper sx={{ width: '100%', overflow: 'hidden' }}>
//       <TableContainer sx={{ maxHeight: 340 }}>
//         <Table stickyHeader aria-label="sticky table">
//           <TableHead>
//             <TableRow>
//               {itemTableHeads.map((itemTableHead, index) => (
//                 <TableCell
//                   sx={{ minWidth: 270, textAlign: 'center' }}
//                   key={`itemTableHead_${index}`}
//                 >
//                   {itemTableHead}
//                 </TableCell>
//               ))}
//               <TableCell></TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {/* <TableRow> */}
//               {/* {itemTableHeads.map((itemTableHead, index) => (
//                 <CheckAccordianFields
//                   key={`${index}_${itemTableHead}_checkAccordianField`}
//                   // handleChange={(value) =>
//                   //   setValues({
//                   //     ...values,
//                   //     [fieldName]: value
//                   //   })
//                   // }
//                   handleBlur={handleBlur}
//                   touched={touched}
//                   values={values}
//                   fieldName={itemTableHead}
//                   schema={schema}
//                   errors={errors}
//                   setFieldValue={setFieldValue}
//                 />
//               ))} */}
//             {/* </TableRow> */}
//             {/* <TableRow>
//               {itemTableHeads.map((item, index) => (
//                 <TableCell sx={{ textAlign: 'center' }} key={`item_${index}`}>
//                   <TextField
//                     id="outlined-basic"
//                     label="Outlined"
//                     variant="outlined"
//                   />
//                 </TableCell>
//               ))}
//               <TableCell>
//                 <IconButton aria-label="expand row" size="small">
//                   <AddIcon />
//                 </IconButton>
//               </TableCell>
//             </TableRow> */}
//           </TableBody>
//         </Table>
//       </TableContainer>
//       {/* </> */}
//     </Paper>
//   );
// };
// export default AccordianTable;
