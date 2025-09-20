import React, { useEffect, memo } from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import AddIcon from '@mui/icons-material/Add';
import { Button, IconButton, Tooltip } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { FieldArray, Formik } from 'formik';
import CheckAccordianFields from './CheckAccordianFields';
import { fi } from 'date-fns/locale';

const AccordianTable = ({
  itemTableHeads,
  schema,
  fieldName,
  handleBlur,
  touched,
  errors,
  values,
  setFieldValue,
  selectedRowData
}) => {
  return (
    <>
      {values[fieldName]?.length > 0 && (
        <Paper sx={{ width: '100%', overflow: 'hidden' }}>
          <TableContainer sx={{ maxHeight: 340 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  {itemTableHeads.map((itemTableHead, index) => (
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
                  name={fieldName}
                  render={({ insert, remove, push }) => (
                    <>
                      {values[fieldName].map((dataItem, index) => (
                        <TableRow key={`${fieldName}_row_${index}`}>
                          {itemTableHeads.map((itemTableHead, innerIndex) => (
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
                              selectedRowData={selectedRowData}
                            />
                          ))}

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

export default memo(AccordianTable);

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
