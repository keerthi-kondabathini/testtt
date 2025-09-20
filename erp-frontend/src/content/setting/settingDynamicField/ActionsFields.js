/* eslint-disable react/prop-types */
import AddIcon from '@mui/icons-material/Add';
import {
  Button,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Tooltip
} from '@mui/material';
import { FieldArray } from 'formik';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router';
import { requestApi } from 'src/mocks/request';
import AccordionForm from './Accordian';
import ObjectTypeField from './DynamicFieldType/ObjectTypeField';
import TextFieldType from './DynamicFieldType/TextFieldType';
import { selectDynamicPageConfig } from 'src/slices/dynamicSlice';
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

const crudOptions = ['create', 'bulk create', 'bulk update'];
const stringOptions = ['PUSH', 'REPLACE'];

const ActionsFields = ({
  values,
  setFieldValue,
  touched,
  handleBlur,
  errors,
  schema
}) => {
  const { endPoint } = useParams();
  const dispatch = useDispatch();
  const [entityNames, setEntityNames] = useState([]);
  const [targetEntityNames, setTargetEntityNames] = useState([]);
  const [selectedTargetEntity, setSelectedTargetEntity] = useState();
  const [selectdSourceFiledName, setSelectdSourceFiledName] = useState();
  const [selectdTargetFiledName1, setSelectdTargetFiledName1] = useState(null);
  const [selectdTargetFiledName2, setSelectdTargetFiledName2] = useState(null);
  const [selectdTargetFiledName3, setSelectdTargetFiledName3] = useState(null);
  const [isLoadMore, setIsLoadMore] = useState(false);
  const selectEntitiesData = useSelector(selectDynamicPageConfig);

  const renderCRUDOptions = ({ values, dataItem }) => {
    if (values?.entity === dataItem?.target_entity) {
      return crudOptions.filter((option) => option === 'bulk update');
    } else {
      return crudOptions.filter((option) => option !== 'bulk update');
    }
  };

  const fieldtypeFn = (schema, fieldName) => {
    let fieldType = null;

    if (schema[fieldName]?.instance === 'Boolean') {
      fieldType = 'Boolean';
    } else if (schema[fieldName]?.instance === 'Number') {
      fieldType = 'Number';
    } else if (schema[fieldName]?.instance === 'String') {
      if (schema[fieldName]?.enumValues.length > 0) {
        fieldType = 'Enum';
      } else {
        fieldType = 'String';
      }
    } else if (schema[fieldName]?.instance === 'Date') {
      fieldType = 'Date';
    } else if (schema[fieldName]?.instance === 'ObjectID') {
      fieldType = 'ObjectID';
    } else if (schema[fieldName]?.instance === 'Array') {
      if (schema[fieldName]?.$embeddedSchemaType?.instance === 'ObjectID') {
        fieldType = 'Array of ObjectID';
      } else if (
        schema[fieldName]?.$embeddedSchemaType?.schema &&
        Object.keys(schema[fieldName]?.$embeddedSchemaType?.schema?.paths)
          ?.length > 0
      ) {
        fieldType = 'Array with Multiple Properties';
      } else {
        fieldType = 'Array';
      }
    }

    return fieldType;
  };

  useEffect(() => {
    async function fetchEntityNames() {
      try {
        const response = await requestApi.getEntity();
        if (response?.statusText === 'OK') {
          setEntityNames(response?.data?.schemas);
          const filteredEntityNames = response?.data?.schemas?.filter(
            (entity) => entity !== endPoint
          );
          setTargetEntityNames(filteredEntityNames);
        } else {
          console.log(response?.message);
        }
      } catch (error) {
        console.log(error);
      }
    }
    fetchEntityNames();
  }, []);
  const shouldRenderMenuOption = (property) => {
    if (property.instance === 'Array' || property.instance === 'Object') {
      return true; // Render menu option for arrays or ObjectIDs
    }
    return false; // Don't render menu option for other types of properties
  };

  const shouldRenderMenuOption2 = (property) => {
    if (
      property.instance === 'Array' ||
      property.instance === 'Object' ||
      property.instance === 'ObjectID'
    ) {
      return true; // Render menu option for arrays or ObjectIDs
    }
    return false; // Don't render menu option for other types of properties
  };
  const shouldRenderMenuOption3 = (property) => {
    if (
      property.instance === 'Object' ||
      property.instance === 'ObjectID' ||
      property.instance === 'Array'
    ) {
      return true; // Render menu option for arrays or ObjectIDs
    }
    return false; // Don't render menu option for other types of properties
  };

  return (
    <>
      <Grid item xs={12}>
        <Stack rowGap={3} alignItems={'start'}>
          <FieldArray
            name="data"
            render={({ insert, remove, push }) => (
              <>
                {values.data.map((dataItem, index) => (
                  <Paper
                    elevation={2}
                    sx={{
                      paddingY: 3,
                      paddingX: 2,
                      width: '100%',
                      border: 1,
                      color: '#ccc'
                    }}
                    key={`dataItem_${index}`}
                  >
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={4}>
                        <FormControl
                          fullWidth
                          error={Boolean(
                            touched.data &&
                              touched.data[index]?.target_entity &&
                              errors.data &&
                              errors.data[index]?.target_entity
                          )}
                        >
                          <InputLabel id={`data_${index}_target_entity`}>
                            Target Entity Name
                          </InputLabel>
                          <Select
                            labelId={`data_${index}_target_entity`}
                            value={dataItem.target_entity}
                            onBlur={handleBlur}
                            name={`data[${index}].target_entity`}
                            label="Target Entity Name"
                            onChange={(e) => {
                              setSelectedTargetEntity(e.target.value);
                              setFieldValue(
                                `data[${index}].target_entity`,
                                e.target.value
                              );
                            }}
                            MenuProps={MenuProps}
                          >
                            {targetEntityNames.length > 0 &&
                              targetEntityNames.map(
                                (filteredEntityName, index) => (
                                  <MenuItem
                                    key={`filteredEntityName_${index}`}
                                    value={filteredEntityName}
                                  >
                                    {filteredEntityName}
                                  </MenuItem>
                                )
                              )}
                          </Select>
                          <FormHelperText>
                            {touched.data &&
                              touched.data[index]?.target_entity &&
                              errors.data &&
                              errors.data[index]?.target_entity}
                          </FormHelperText>
                        </FormControl>
                      </Grid>

                      {/* crud dropdown */}

                      <Grid item xs={12} md={4}>
                        <FormControl
                          fullWidth
                          error={Boolean(
                            touched.data &&
                              touched.data[index]?.crud &&
                              errors.data &&
                              errors.data[index]?.crud
                          )}
                        >
                          <InputLabel id={`data_${index}_crud`}>
                            Crud
                          </InputLabel>
                          <Select
                            labelId={`data_${index}_crud`}
                            value={dataItem.crud}
                            onBlur={handleBlur}
                            name={`data[${index}].crud`}
                            label="Crud"
                            onChange={(e) => {
                              setFieldValue(
                                `data[${index}].crud`,
                                e.target.value
                              );
                            }}
                            MenuProps={MenuProps}
                          >
                            {renderCRUDOptions({ values, dataItem })?.map(
                              (option, idx) => (
                                <MenuItem key={idx} value={option}>
                                  {option}
                                </MenuItem>
                              )
                            )}
                          </Select>
                          <FormHelperText>
                            {touched.data &&
                              touched.data[index]?.crud &&
                              errors.data &&
                              errors.data[index]?.crud}
                          </FormHelperText>
                        </FormControl>
                      </Grid>

                      <Grid item xs={12} md={4}>
                        <FormControl
                          fullWidth
                          error={Boolean(
                            touched.data &&
                              touched.data[index]?.payload &&
                              errors.data &&
                              errors.data[index]?.payload
                          )}
                        >
                          <InputLabel
                            id={dataItem.payload.mapping.target_field_1}
                          >
                            Target filed-1 Name
                          </InputLabel>
                          <Select
                            labelId={`data_${index}_payload_mapping_target_field_1`}
                            value={dataItem.payload.mapping.target_field_1}
                            onBlur={handleBlur}
                            name={dataItem.payload.mapping.target_field_1}
                            label="target_filed_name"
                            onChange={(e) => {
                              const selectedValue = e.target.value;
                              if (selectedValue) {
                                setSelectdTargetFiledName1(
                                  selectEntitiesData[selectedValue]
                                );
                              }
                              setFieldValue(
                                `data[${index}].payload.mapping.target_field_1`,
                                e.target.value
                              );

                              const fieldType = fieldtypeFn(
                                selectEntitiesData,
                                selectedValue
                              );
                              setFieldValue(
                                `data[${index}].payload.mapping.target_field_1_type`,
                                fieldType
                              );
                              // if (
                              //   selectEntitiesData[selectedValue].instance ===
                              //     'Array' &&
                              //   !selectEntitiesData[selectedValue].schema
                              // ) {
                              //   setFieldValue(
                              //     `data[${index}].payload.mapping.target_field_1_type`,
                              //     'Array String'
                              //   );
                              // } else {
                              //   setFieldValue(
                              //     `data[${index}].payload.mapping.target_field_1_type`,
                              //     selectEntitiesData[selectedValue].instance
                              //   );
                              // }
                            }}
                            MenuProps={MenuProps}
                          >
                            {selectEntitiesData &&
                              Object.keys(selectEntitiesData).map(
                                (key, index) => {
                                  const property = selectEntitiesData[key];
                                  if (
                                    dataItem.crud === 'create' &&
                                    shouldRenderMenuOption(property)
                                  ) {
                                    return (
                                      <MenuItem
                                        key={index}
                                        value={property.path}
                                      >
                                        {property.path}
                                      </MenuItem>
                                    );
                                  } else if (
                                    dataItem.crud === 'bulk create' &&
                                    shouldRenderMenuOption3(property)
                                  ) {
                                    return (
                                      <MenuItem
                                        key={index}
                                        value={property.path}
                                      >
                                        {property.path}
                                      </MenuItem>
                                    );
                                  }

                                  if (dataItem.crud === 'bulk update') {
                                    return (
                                      <MenuItem
                                        key={index}
                                        value={property.path}
                                      >
                                        {property.path}
                                      </MenuItem>
                                    );
                                  }
                                  return null;
                                }
                              )}
                          </Select>
                          <FormHelperText>
                            {touched.data &&
                              touched.data[index]?.payload &&
                              errors.data &&
                              errors.data[index]?.payload}
                          </FormHelperText>
                        </FormControl>
                      </Grid>

                      {dataItem.crud === 'bulk update' && (
                        <>
                          {((dataItem?.payload?.mapping?.target_field_1_type !==
                            '' &&
                            dataItem?.payload?.mapping?.target_field_1_type ===
                              'String') ||
                            dataItem?.payload?.mapping?.target_field_1_type ===
                              'Date' ||
                            dataItem?.payload?.mapping?.target_field_1_type ===
                              'Number') && (
                            <Grid item xs={12} md={4}>
                              <TextFieldType
                                fieldValue={`mapping.updated_value`}
                                fieldName="Target filed-1 Value"
                                handleBlur={handleBlur}
                                errors={errors}
                                touched={touched}
                                selectdTargetFiledName={selectdTargetFiledName1}
                                dataItem={dataItem}
                                index={index}
                                setFieldValue={setFieldValue}
                              />
                            </Grid>
                          )}
                          {dataItem?.payload?.mapping?.target_field_1_type !==
                            '' &&
                            dataItem?.payload?.mapping?.target_field_1_type ===
                              'Array' && (
                              <Grid item xs={12} md={4}>
                                <FormControl
                                  fullWidth
                                  error={Boolean(
                                    touched.data &&
                                      touched.data[index]?.payload &&
                                      errors.data &&
                                      errors.data[index]?.payload
                                  )}
                                >
                                  <InputLabel
                                    id={`data_${index}_payload.mapping.target_field_1`}
                                  >
                                    Target filed-2 Name
                                  </InputLabel>
                                  <Select
                                    value={
                                      dataItem.payload.mapping.target_field_2
                                    }
                                    onBlur={handleBlur}
                                    name={`data[${index}].payload.mapping?.target_field_2`}
                                    label="target_filed_name"
                                    onChange={(e) => {
                                      setSelectdTargetFiledName2(
                                        selectdTargetFiledName1?.schema?.paths[
                                          e.target.value
                                        ]
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.target_field_2`,
                                        e.target.value
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.target_field_2_type`,
                                        selectdTargetFiledName1?.schema?.paths[
                                          e.target.value
                                        ].instance
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.depth`,
                                        2
                                      );
                                    }}
                                    MenuProps={MenuProps}
                                  >
                                    {selectdTargetFiledName1 &&
                                      Object?.keys(
                                        selectdTargetFiledName1?.schema
                                          ?.paths || {}
                                      ).map((key, index) => (
                                        <MenuItem key={index} value={key}>
                                          {key}
                                        </MenuItem>
                                      ))}
                                  </Select>
                                  <FormHelperText>
                                    {touched.data &&
                                      touched.data[index]?.payload &&
                                      errors.data &&
                                      errors.data[index]?.payload}
                                  </FormHelperText>
                                </FormControl>
                              </Grid>
                            )}
                          {dataItem?.payload?.mapping?.target_field_1_type !==
                            '' &&
                            dataItem?.payload?.mapping?.target_field_1_type ===
                              'Boolean' && (
                              <Grid item xs={12} md={4}>
                                <FormControl
                                  fullWidth
                                  // error={Boolean(touched[itemTableHead] && errors[itemTableHead])}
                                >
                                  <InputLabel
                                    id={`dataItem.payload?.mapping?.updated_value`}
                                  >
                                    Target filed-1 Value
                                  </InputLabel>

                                  <Select
                                    labelId={`data_${index}_payload`}
                                    value={
                                      dataItem.payload?.mapping
                                        ?.updated_value === true
                                        ? 'yes'
                                        : 'no'
                                    }
                                    onBlur={handleBlur}
                                    name={
                                      dataItem.payload.mapping.updated_value
                                    }
                                    label="target_filed_value"
                                    onChange={(e) => {
                                      setFieldValue(
                                        `data[${index}].payload.mapping.updated_value`,
                                        e.target.value === 'yes' ? true : false
                                      );
                                    }}
                                  >
                                    <MenuItem value="yes">Yes</MenuItem>
                                    <MenuItem value="no">No</MenuItem>
                                  </Select>
                                </FormControl>
                              </Grid>
                            )}
                          {dataItem?.payload?.mapping?.target_field_2_type !==
                            '' &&
                            dataItem?.payload?.mapping?.target_field_2_type ===
                              'Boolean' && (
                              <Grid item xs={12} md={4}>
                                <FormControl
                                  fullWidth
                                  error={Boolean(
                                    touched.data &&
                                      touched.data[index]?.payload &&
                                      errors.data &&
                                      errors.data[index]?.payload
                                  )}
                                >
                                  <InputLabel
                                    id={`data_${index}_payload.mapping.updated_value`}
                                  >
                                    Target filed-2 value
                                  </InputLabel>
                                  <Select
                                    value={
                                      dataItem.payload.mapping.updated_value ===
                                      true
                                        ? 'yes'
                                        : 'no'
                                    }
                                    onBlur={handleBlur}
                                    name={`data[${index}].payload.mapping.updated_value`}
                                    label="target_filed_value"
                                    onChange={(e) => {
                                      setFieldValue(
                                        `data[${index}].payload.mapping.updated_value`,
                                        e.target.value === 'yes' ? true : false
                                      );
                                    }}
                                    MenuProps={MenuProps}
                                  >
                                    <MenuItem value="yes">Yes</MenuItem>
                                    <MenuItem value="no">No</MenuItem>
                                  </Select>
                                  <FormHelperText>
                                    {touched.data &&
                                      touched.data[index]?.payload &&
                                      errors.data &&
                                      errors.data[index]?.payload}
                                  </FormHelperText>
                                </FormControl>
                              </Grid>
                            )}
                          {(dataItem?.payload?.mapping?.target_field_2_type !==
                            '' &&
                            dataItem?.payload?.mapping?.target_field_2_type ===
                              'Number') ||
                            (dataItem?.payload?.mapping?.target_field_2_type ===
                              'String' && (
                              <Grid item xs={12} md={4}>
                                <TextFieldType
                                  fieldValue={`mapping.updated_value`}
                                  fieldName="Target filed-2 Value"
                                  handleBlur={handleBlur}
                                  errors={errors}
                                  touched={touched}
                                  selectdTargetFiledName={
                                    selectdTargetFiledName1
                                  }
                                  dataItem={dataItem}
                                  index={index}
                                  setFieldValue={setFieldValue}
                                />
                              </Grid>
                            ))}
                          {/* {dataItem?.payload.target_filed_name.subfiled1.type !==
                        '' &&
                        dataItem?.payload.target_filed_name.subfiled1.type ===
                          'Array' && (
                          <Grid item xs={12} md={4}>
                            <FormControl
                              fullWidth
                              error={Boolean(
                                touched.data?.[index]?.payload &&
                                  errors.data?.[index]?.payload
                              )}
                            >
                              <InputLabel
                                id={`data_${index}_payload.target_filed_name.subfiled1.value`}
                              >
                                Target Subfiled-1 Value
                              </InputLabel>
                              <Select
                                value={
                                  dataItem.payload.target_filed_name.subfiled1
                                    .value
                                }
                                onBlur={handleBlur}
                                name={`dataItem.payload.target_filed_name.subfiled1.value`}
                                label="target_filed_value"
                                onChange={(e) => {
                                  setSelectdTargetFiledName2(
                                    selectdTargetFiledName1?.schema?.paths?.[
                                      e.target.value
                                    ]
                                  );
                                  setFieldValue(
                                    `data[${index}].payload.target_filed_name.subfiled1.value`,
                                    e.target.value
                                  );
                                  setFieldValue(
                                    `data[${index}].payload.target_filed_name.subfiled2.type`,
                                    selectdTargetFiledName1?.schema?.paths?.[
                                      e.target.value
                                    ].instance
                                  );
                                }}
                                MenuProps={MenuProps}
                              >
                                {selectdTargetFiledName1?.schema?.paths &&
                                  Object.keys(
                                    selectdTargetFiledName1.schema.paths
                                  ).map((key, index) => (
                                    <MenuItem key={index} value={key}>
                                      {key}
                                    </MenuItem>
                                  ))}
                              </Select>
                              <FormHelperText>
                                {touched.data?.[index]?.payload &&
                                  errors.data?.[index]?.payload}
                              </FormHelperText>
                            </FormControl>
                          </Grid>
                        )} */}
                          {dataItem?.payload?.mapping?.target_field_1_type !==
                            '' &&
                            dataItem?.payload?.mapping?.target_field_1_type ===
                              'Array of ObjectID' && (
                              <Grid item xs={12} md={4}>
                                <ObjectTypeField
                                  fieldValue={'mapping.updated_value'}
                                  fieldName="Target field-1 Value"
                                  handleBlur={handleBlur}
                                  errors={errors}
                                  touched={touched}
                                  selectdTargetFiledName={
                                    selectdTargetFiledName1
                                  }
                                  dataItem={dataItem}
                                  index={index}
                                  setFieldValue={setFieldValue}
                                  schema={schema}
                                  populateFieldName={
                                    selectdTargetFiledName1?.path
                                  }
                                />
                              </Grid>
                            )}
                          {dataItem?.payload?.mapping?.target_field_1_type !==
                            '' &&
                            dataItem?.payload?.mapping?.target_field_1_type ===
                              'ObjectID' && (
                              <Grid item xs={12} md={4}>
                                <ObjectTypeField
                                  fieldValue={'mapping.updated_value'} // Removed quotes to use the actual value
                                  fieldName="Target field-1 Value"
                                  handleBlur={handleBlur}
                                  errors={errors}
                                  touched={touched}
                                  selectdTargetFiledName={
                                    selectdTargetFiledName1
                                  }
                                  dataItem={dataItem}
                                  index={index}
                                  setFieldValue={setFieldValue}
                                  schema={schema}
                                  populateFieldName={
                                    selectdTargetFiledName1?.path
                                  }
                                />
                              </Grid>
                            )}
                        </>
                      )}

                      {dataItem.crud === 'create' && (
                        <>
                          {dataItem?.payload?.mapping?.target_field_1_type !==
                            '' &&
                            dataItem?.payload?.mapping?.target_field_1_type ===
                              'Array' && (
                              <Grid item xs={12} md={4}>
                                <FormControl
                                  fullWidth
                                  error={Boolean(
                                    touched.data &&
                                      touched.data[index]?.payload &&
                                      errors.data &&
                                      errors.data[index]?.payload
                                  )}
                                >
                                  <InputLabel
                                    id={`data_${index}_payload.mapping.target_field_1`}
                                  >
                                    Target filed-2 Name
                                  </InputLabel>
                                  <Select
                                    value={
                                      dataItem.payload.mapping.target_field_2
                                    }
                                    onBlur={handleBlur}
                                    name={`data[${index}].payload.mapping?.target_field_2`}
                                    label="target_filed_name"
                                    onChange={(e) => {
                                      setSelectdTargetFiledName2(
                                        selectdTargetFiledName1?.schema?.paths[
                                          e.target.value
                                        ]
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.target_field_2`,
                                        e.target.value
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.target_field_2_type`,
                                        selectdTargetFiledName1?.schema?.paths[
                                          e.target.value
                                        ].instance
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.depth`,
                                        2
                                      );
                                    }}
                                    MenuProps={MenuProps}
                                  >
                                    {selectdTargetFiledName1 &&
                                      Object.keys(
                                        selectdTargetFiledName1?.schema
                                          ?.paths || {}
                                      ).map((key, index) => {
                                        const property =
                                          selectdTargetFiledName1.schema.paths[
                                            key
                                          ];
                                        if (
                                          (dataItem.crud === 'create' ||
                                            dataItem.crud === 'bulk create') &&
                                          shouldRenderMenuOption2(property)
                                        ) {
                                          return (
                                            <MenuItem
                                              key={index}
                                              value={property.path}
                                            >
                                              {property.path}
                                            </MenuItem>
                                          );
                                        }

                                        return null;
                                      })}
                                  </Select>
                                  <FormHelperText>
                                    {touched.data &&
                                      touched.data[index]?.payload &&
                                      errors.data &&
                                      errors.data[index]?.payload}
                                  </FormHelperText>
                                </FormControl>
                              </Grid>
                            )}
                          {dataItem?.payload?.mapping?.target_field_1_type !==
                            '' &&
                            dataItem?.payload?.mapping?.target_field_1_type ===
                              'Array with Multiple Properties' && (
                              <Grid item xs={12} md={4}>
                                <FormControl
                                  fullWidth
                                  error={Boolean(
                                    touched.data &&
                                      touched.data[index]?.payload &&
                                      errors.data &&
                                      errors.data[index]?.payload
                                  )}
                                >
                                  <InputLabel
                                    id={`data_${index}_payload.mapping.target_field_1`}
                                  >
                                    Target filed-2 Name
                                  </InputLabel>
                                  <Select
                                    value={
                                      dataItem.payload.mapping.target_field_2
                                    }
                                    onBlur={handleBlur}
                                    name={`data[${index}].payload.mapping?.target_field_2`}
                                    label="target_filed_name"
                                    onChange={(e) => {
                                      setSelectdTargetFiledName2(
                                        selectdTargetFiledName1?.schema?.paths[
                                          e.target.value
                                        ]
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.target_field_2`,
                                        e.target.value
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.target_field_2_type`,
                                        selectdTargetFiledName1?.schema?.paths[
                                          e.target.value
                                        ].instance
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.depth`,
                                        2
                                      );
                                    }}
                                    MenuProps={MenuProps}
                                  >
                                    {selectdTargetFiledName1 &&
                                      Object?.keys(
                                        selectdTargetFiledName1?.schema
                                          ?.paths || {}
                                      ).map((key, index) => (
                                        <MenuItem key={index} value={key}>
                                          {key}
                                        </MenuItem>
                                      ))}
                                  </Select>
                                  <FormHelperText>
                                    {touched.data &&
                                      touched.data[index]?.payload &&
                                      errors.data &&
                                      errors.data[index]?.payload}
                                  </FormHelperText>
                                </FormControl>
                              </Grid>
                            )}
                        </>
                      )}

                      {dataItem.crud === 'bulk create' && (
                        <>
                          {/* {dataItem?.payload?.mapping?.target_field_1_type !==
                            '' &&
                            dataItem?.payload?.mapping?.target_field_1_type ===
                              'ObjectID' && (
                              <Grid item xs={12} md={4}>
                                <ObjectTypeField
                                  fieldValue={`mapping.updated_value`}
                                  fieldName="Target Subfiled-1 Value"
                                  handleBlur={handleBlur}
                                  errors={errors}
                                  touched={touched}
                                  selectdTargetFiledName={
                                    selectdTargetFiledName1
                                  }
                                  dataItem={dataItem}
                                  index={index}
                                  setFieldValue={setFieldValue}
                                  schema={schema}
                                  populateFieldName={
                                    selectdTargetFiledName1?.path
                                  }
                                />
                              </Grid>
                            )} */}

                          {dataItem?.payload?.mapping?.target_field_1_type !==
                            '' &&
                            dataItem?.payload?.mapping?.target_field_1_type ===
                              'Array with Multiple Properties' && (
                              <Grid item xs={12} md={4}>
                                <FormControl
                                  fullWidth
                                  error={Boolean(
                                    touched.data &&
                                      touched.data[index]?.payload &&
                                      errors.data &&
                                      errors.data[index]?.payload
                                  )}
                                >
                                  <InputLabel
                                    id={`data_${index}_payload.mapping.target_field_1`}
                                  >
                                    Target filed-2 Name
                                  </InputLabel>
                                  <Select
                                    value={
                                      dataItem.payload.mapping.target_field_2
                                    }
                                    onBlur={handleBlur}
                                    name={`data[${index}].payload.mapping?.target_field_2`}
                                    label="target_filed_name"
                                    onChange={(e) => {
                                      setSelectdTargetFiledName2(
                                        selectdTargetFiledName1?.schema?.paths[
                                          e.target.value
                                        ]
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.target_field_2`,
                                        e.target.value
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.target_field_2_type`,
                                        selectdTargetFiledName1?.schema?.paths[
                                          e.target.value
                                        ].instance
                                      );
                                      setFieldValue(
                                        `data[${index}].payload.mapping.depth`,
                                        2
                                      );
                                    }}
                                    MenuProps={MenuProps}
                                  >
                                    {selectdTargetFiledName1 &&
                                      Object?.keys(
                                        selectdTargetFiledName1?.schema
                                          ?.paths || {}
                                      ).map((key, index) => (
                                        <MenuItem key={index} value={key}>
                                          {key}
                                        </MenuItem>
                                      ))}
                                  </Select>
                                  <FormHelperText>
                                    {touched.data &&
                                      touched.data[index]?.payload &&
                                      errors.data &&
                                      errors.data[index]?.payload}
                                  </FormHelperText>
                                </FormControl>
                              </Grid>
                            )}
                        </>
                      )}

                      {/* {(selectdTargetFiledName2?.instance === 'String' ||
                        selectdTargetFiledName2?.instance === 'Date' ||
                        selectdTargetFiledName2?.instance === 'Number') && (
                        <Grid item xs={12} md={4}>
                          <TextFieldType
                            fieldValue={`target_filed_name.subfiled2`}
                            fieldName="Target Subfiled-2 Value"
                            handleBlur={handleBlur}
                            errors={errors}
                            touched={touched}
                            selectdTargetFiledName={selectdTargetFiledName2}
                            dataItem={dataItem}
                            index={index}
                            setFieldValue={setFieldValue}
                          />
                        </Grid>
                      )} */}
                      {/* {selectdTargetFiledName2?.instance === 'Array' && (
                        <Grid item xs={12} md={4}>
                          <FormControl
                            fullWidth
                            error={Boolean(
                              touched.data &&
                                touched.data[index]?.payload &&
                                errors.data &&
                                errors.data[index]?.payload
                            )}
                          >
                            <InputLabel
                              id={`data_${index}_payload.target_filed_name`}
                            >
                              Target filed Name
                            </InputLabel>
                            <Select
                              value={dataItem.payload?.target_filed_name}
                              onBlur={handleBlur}
                              name={`data[${index}].payload.target_filed_name`}
                              label="target_filed_name"
                              onChange={(e) => {
                                setSelectdTargetFiledName3(
                                  selectdTargetFiledName2?.schema.paths[
                                    e.target.value
                                  ]
                                );
                                setFieldValue(
                                  `data[${index}].payload.target_filed_name`,
                                  e.target.value
                                );
                              }}
                              MenuProps={MenuProps}
                            >
                              {selectdTargetFiledName2 &&
                                Object.keys(
                                  selectdTargetFiledName2.schema.paths
                                ).map((key, index) => (
                                  <MenuItem key={index} value={key}>
                                    {key}
                                  </MenuItem>
                                ))}
                            </Select>
                            <FormHelperText>
                              {touched.data &&
                                touched.data[index]?.payload &&
                                errors.data &&
                                errors.data[index]?.payload}
                            </FormHelperText>
                          </FormControl>
                        </Grid>
                      )} */}
                      <Grid item xs={12} md={4}>
                        <TextField
                          label="Button Name"
                          onBlur={handleBlur}
                          error={Boolean(
                            touched.data &&
                              touched.data[index]?.button_name &&
                              errors.data &&
                              errors.data[index]?.button_name
                          )}
                          helperText={
                            touched.data &&
                            touched.data[index]?.button_name &&
                            errors.data &&
                            errors.data[index]?.button_name
                          }
                          variant="outlined"
                          fullWidth
                          name={`data[${index}]?.button_name`}
                          value={dataItem.button_name}
                          onChange={(e) =>
                            setFieldValue(
                              `data[${index}].button_name`,
                              e.target.value
                            )
                          }
                        />
                      </Grid>

                      <Grid item xs={12} md={4}>
                        <TextField
                          label="Icon Url"
                          onBlur={handleBlur}
                          variant="outlined"
                          fullWidth
                          name={`data[${index}].icon`}
                          error={Boolean(
                            touched.data &&
                              touched.data[index]?.icon &&
                              errors.data &&
                              errors.data[index]?.icon
                          )}
                          helperText={
                            touched.data &&
                            touched.data[index]?.icon &&
                            errors.data &&
                            errors.data[index]?.icon
                          }
                          value={dataItem.icon}
                          onChange={(e) =>
                            setFieldValue(`data[${index}].icon`, e.target.value)
                          }
                        />
                      </Grid>
                      <Grid item xs={12} md={12}>
                        {true && (
                          <AccordionForm
                            position={index}
                            fieldName="condition"
                            setFieldValue={setFieldValue}
                            values={dataItem}
                            schema={schema}
                            errors={errors}
                            handleBlur={handleBlur}
                            touched={touched}
                          />
                        )}
                      </Grid>
                    </Grid>
                  </Paper>
                ))}
                <Tooltip title="Add Row">
                  <Button
                    type="button"
                    color="primary"
                    variant="contained"
                    onClick={() =>
                      push({
                        source_filed_name: '_id',
                        target_entity: '',
                        crud: '',
                        button_name: '',
                        icon: '',
                        payload: {
                          mapping: {}
                        },
                        condition: [
                          {
                            name: '',
                            value: ''
                          }
                        ]
                      })
                    }
                  >
                    <AddIcon />
                  </Button>
                </Tooltip>
              </>
            )}
          />
        </Stack>
      </Grid>
    </>
  );
};

export default ActionsFields;
