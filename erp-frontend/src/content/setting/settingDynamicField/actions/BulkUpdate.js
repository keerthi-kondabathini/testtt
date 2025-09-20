// import React, { useEffect, useState } from 'react';
// import {
//   Box,
//   Button,
//   Checkbox,
//   Chip,
//   FormControl,
//   FormControlLabel,
//   FormHelperText,
//   Grid,
//   InputLabel,
//   ListItemText,
//   MenuItem,
//   OutlinedInput,
//   Paper,
//   Select,
//   Stack,
//   Switch,
//   TextField,
//   Tooltip
// } from '@mui/material';
// import AddIcon from '@mui/icons-material/Add';
// import CloseIcon from '@mui/icons-material/Close';
// import TextFieldType from './DynamicFieldType/TextFieldType';
// import ObjectTypeField from './DynamicFieldType/ObjectTypeField';
// import {
//   getEntityAsync,
//   getEntitySettingAsync,
// } from 'src/slices/schemaSlice';
// import { FieldArray } from 'formik';
// import { requestApi } from 'src/mocks/request';
// import { useDispatch, useSelector } from 'react-redux';
// const ITEM_HEIGHT = 48;
// const ITEM_PADDING_TOP = 8;
// const MenuProps = {
//   PaperProps: {
//     style: {
//       maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
//       width: 250
//     }
//   }
// };

// const crudOptions = ['create', 'bulk create', 'bulk update'];
// const stringOptions = ['PUSH', 'REPLACE'];

//   const renderCRUDOptions = ({ values, dataItem }) => {
//     if (values?.entity === dataItem?.target_entity) {
//       return crudOptions.filter((option) => option === 'bulk update');
//     } else {
//       return crudOptions.filter((option) => option !== 'bulk update');
//     }
//   };

// const BulkUpdate = ({dataItem,handleBlur,errors,selectdTargetFiledName,selectdTargetFiledName1,setFieldValue,setSelectdTargetFiledName2,index,touched}) => {
//   return
//   (
//     <>

//   {((dataItem?.payload?.mapping?.target_field_1_type !==
//                         '' &&
//                         dataItem?.payload?.mapping?.target_field_1_type ===
//                           'String') ||
//                         dataItem?.payload?.mapping?.target_field_1_type ===
//                           'Date' ||
//                         dataItem?.payload?.mapping?.target_field_1_type ===
//                           'Number') && (
//                         <Grid item xs={12} md={4}>
//                           <TextFieldType
//                             fieldValue={`mapping.updated_value`}
//                             fieldName="Target filed-1 Value"
//                             handleBlur={handleBlur}
//                             errors={errors}
//                             touched={touched}
//                             selectdTargetFiledName={selectdTargetFiledName1}
//                             dataItem={dataItem}
//                             index={index}
//                             setFieldValue={setFieldValue}
//                           />
//                         </Grid>
//                       )}
//                       {dataItem?.payload?.mapping?.target_field_1_type !== '' &&
//                         dataItem?.payload?.mapping?.target_field_1_type ===
//                           'Array' && (
//                           <Grid item xs={12} md={4}>
//                             <FormControl
//                               fullWidth
//                               error={Boolean(
//                                 touched.data &&
//                                   touched.data[index]?.payload &&
//                                   errors.data &&
//                                   errors.data[index]?.payload
//                               )}
//                             >
//                               <InputLabel
//                                 id={`data_${index}_payload.mapping.target_field_1`}
//                               >
//                                 Target filed-2 Name
//                               </InputLabel>
//                               <Select
//                                 value={dataItem.payload.mapping.target_field_2}
//                                 onBlur={handleBlur}
//                                 name={`data[${index}].payload.mapping?.target_field_2`}
//                                 label="target_filed_name"
//                                 onChange={(e) => {
//                                   setSelectdTargetFiledName2(
//                                     selectdTargetFiledName1?.schema?.paths[
//                                       e.target.value
//                                     ]
//                                   );
//                                   setFieldValue(
//                                     `data[${index}].payload.mapping.target_field_2`,
//                                     e.target.value
//                                   );
//                                   setFieldValue(
//                                     `data[${index}].payload.mapping.target_field_2_type`,
//                                     selectdTargetFiledName1?.schema?.paths[
//                                       e.target.value
//                                     ].instance
//                                   );
//                                   setFieldValue(
//                                     `data[${index}].payload.mapping.depth`,
//                                     2
//                                   );
//                                 }}
//                                 MenuProps={MenuProps}
//                               >
//                                 {selectdTargetFiledName1 &&
//                                   Object?.keys(
//                                     selectdTargetFiledName1?.schema?.paths || {}
//                                   ).map((key, index) => (
//                                     <MenuItem key={index} value={key}>
//                                       {key}
//                                     </MenuItem>
//                                   ))}
//                               </Select>
//                               <FormHelperText>
//                                 {touched.data &&
//                                   touched.data[index]?.payload &&
//                                   errors.data &&
//                                   errors.data[index]?.payload}
//                               </FormHelperText>
//                             </FormControl>
//                           </Grid>
//                         )}

//                       {dataItem?.payload?.mapping?.target_field_1_type !== '' &&
//                         dataItem?.payload?.mapping?.target_field_1_type ===
//                           'Boolean' && (
//                           <Grid item xs={12} md={4}>
//                             <FormControl
//                               fullWidth
//                               // error={Boolean(touched[itemTableHead] && errors[itemTableHead])}
//                             >
//                               <InputLabel
//                                 id={`dataItem.payload?.mapping?.updated_value`}
//                               >
//                                 Target filed-1 Value
//                               </InputLabel>

//                               <Select
//                                 labelId={`data_${index}_payload`}
//                                 value={
//                                   dataItem.payload?.mapping?.updated_value ===
//                                   true
//                                     ? 'yes'
//                                     : 'no'
//                                 }
//                                 onBlur={handleBlur}
//                                 name={dataItem.payload.mapping.updated_value}
//                                 label="target_filed_value"
//                                 onChange={(e) => {
//                                   setFieldValue(
//                                     `data[${index}].payload.mapping.updated_value`,
//                                     e.target.value === 'yes' ? true : false
//                                   );
//                                 }}
//                               >
//                                 <MenuItem value="yes">Yes</MenuItem>
//                                 <MenuItem value="no">No</MenuItem>
//                               </Select>
//                             </FormControl>
//                           </Grid>
//                         )}

//                       {dataItem?.payload?.mapping?.target_field_1_type !== '' &&
//                         dataItem?.payload?.mapping?.target_field_1_type ===
//                           'Array String' && (
//                           <Grid item xs={12} md={4}>
//                             <FormControl
//                               fullWidth
//                               error={Boolean(
//                                 touched.data &&
//                                   touched.data[index]?.payload &&
//                                   errors.data &&
//                                   errors.data[index]?.payload
//                               )}
//                             >
//                               <InputLabel
//                                 id={`data_${index}_payload.mapping.updated_value`}
//                               >
//                                 Target filed-2 Value
//                               </InputLabel>
//                               <Select
//                                 value={dataItem.payload.mapping.updated_value}
//                                 onBlur={handleBlur}
//                                 name={`data[${index}].payload.mapping.updated_value`}
//                                 label="target_filed_value"
//                                 onChange={(e) => {
//                                   setFieldValue(
//                                     `data[${index}].payload.mapping.updated_value`,
//                                     e.target.value
//                                   );
//                                 }}
//                                 MenuProps={MenuProps}
//                               >
//                                 {stringOptions.map((key, index) => (
//                                   <MenuItem key={index} value={key}>
//                                     {key}
//                                   </MenuItem>
//                                 ))}
//                               </Select>
//                               <FormHelperText>
//                                 {touched.data &&
//                                   touched.data[index]?.payload &&
//                                   errors.data &&
//                                   errors.data[index]?.payload}
//                               </FormHelperText>
//                             </FormControl>
//                           </Grid>
//                         )}

//                       {dataItem?.payload?.mapping?.target_field_2_type !== '' &&
//                         dataItem?.payload?.mapping?.target_field_2_type ===
//                           'Boolean' && (
//                           <Grid item xs={12} md={4}>
//                             <FormControl
//                               fullWidth
//                               error={Boolean(
//                                 touched.data &&
//                                   touched.data[index]?.payload &&
//                                   errors.data &&
//                                   errors.data[index]?.payload
//                               )}
//                             >
//                               <InputLabel
//                                 id={`data_${index}_payload.mapping.updated_value`}
//                               >
//                                 Target filed-2 value
//                               </InputLabel>
//                               <Select
//                                 value={
//                                   dataItem.payload.mapping.updated_value ===
//                                   true
//                                     ? 'yes'
//                                     : 'no'
//                                 }
//                                 onBlur={handleBlur}
//                                 name={`data[${index}].payload.mapping.updated_value`}
//                                 label="target_filed_value"
//                                 onChange={(e) => {
//                                   setFieldValue(
//                                     `data[${index}].payload.mapping.updated_value`,
//                                     e.target.value === 'yes' ? true : false
//                                   );
//                                 }}
//                                 MenuProps={MenuProps}
//                               >
//                                 <MenuItem value="yes">Yes</MenuItem>
//                                 <MenuItem value="no">No</MenuItem>
//                               </Select>
//                               <FormHelperText>
//                                 {touched.data &&
//                                   touched.data[index]?.payload &&
//                                   errors.data &&
//                                   errors.data[index]?.payload}
//                               </FormHelperText>
//                             </FormControl>
//                           </Grid>
//                         )}

//                       {(dataItem?.payload?.mapping?.target_field_2_type !==
//                         '' &&
//                         dataItem?.payload?.mapping?.target_field_2_type ===
//                           'Number') ||
//                         (dataItem?.payload?.mapping?.target_field_2_type ===
//                           'String' && (
//                           <Grid item xs={12} md={4}>
//                             <TextFieldType
//                               fieldValue={`mapping.updated_value`}
//                               fieldName="Target filed-2 Value"
//                               handleBlur={handleBlur}
//                               errors={errors}
//                               touched={touched}
//                               selectdTargetFiledName={selectdTargetFiledName1}
//                               dataItem={dataItem}
//                               index={index}
//                               setFieldValue={setFieldValue}
//                             />
//                           </Grid>
//                         ))}
//                       {/* {dataItem?.payload.target_filed_name.subfiled1.type !==
//                         '' &&
//                         dataItem?.payload.target_filed_name.subfiled1.type ===
//                           'Array' && (
//                           <Grid item xs={12} md={4}>
//                             <FormControl
//                               fullWidth
//                               error={Boolean(
//                                 touched.data?.[index]?.payload &&
//                                   errors.data?.[index]?.payload
//                               )}
//                             >
//                               <InputLabel
//                                 id={`data_${index}_payload.target_filed_name.subfiled1.value`}
//                               >
//                                 Target Subfiled-1 Value
//                               </InputLabel>
//                               <Select
//                                 value={
//                                   dataItem.payload.target_filed_name.subfiled1
//                                     .value
//                                 }
//                                 onBlur={handleBlur}
//                                 name={`dataItem.payload.target_filed_name.subfiled1.value`}
//                                 label="target_filed_value"
//                                 onChange={(e) => {
//                                   setSelectdTargetFiledName2(
//                                     selectdTargetFiledName1?.schema?.paths?.[
//                                       e.target.value
//                                     ]
//                                   );
//                                   setFieldValue(
//                                     `data[${index}].payload.target_filed_name.subfiled1.value`,
//                                     e.target.value
//                                   );
//                                   setFieldValue(
//                                     `data[${index}].payload.target_filed_name.subfiled2.type`,
//                                     selectdTargetFiledName1?.schema?.paths?.[
//                                       e.target.value
//                                     ].instance
//                                   );
//                                 }}
//                                 MenuProps={MenuProps}
//                               >
//                                 {selectdTargetFiledName1?.schema?.paths &&
//                                   Object.keys(
//                                     selectdTargetFiledName1.schema.paths
//                                   ).map((key, index) => (
//                                     <MenuItem key={index} value={key}>
//                                       {key}
//                                     </MenuItem>
//                                   ))}
//                               </Select>
//                               <FormHelperText>
//                                 {touched.data?.[index]?.payload &&
//                                   errors.data?.[index]?.payload}
//                               </FormHelperText>
//                             </FormControl>
//                           </Grid>
//                         )} */}

//                       {dataItem?.payload?.mapping?.target_field_1_type !== '' &&
//                         dataItem?.payload?.mapping?.target_field_1_type ===
//                           'ObjectID' && (
//                           <Grid item xs={12} md={4}>
//                             <ObjectTypeField
//                               fieldValue={`mapping.updated_value`}
//                               fieldName="Target Subfiled-1 Value"
//                               handleBlur={handleBlur}
//                               errors={errors}
//                               touched={touched}
//                               selectdTargetFiledName={selectdTargetFiledName1}
//                               dataItem={dataItem}
//                               index={index}
//                               setFieldValue={setFieldValue}
//                               schema={schema}
//                               populateFieldName={selectdTargetFiledName1?.path}
//                             />
//                           </Grid>
//                         )}

//      </>
//   );
// }

// export default BulkUpdate
