import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, CircularProgress, Grid, Typography, Box } from '@mui/material';
import { Formik } from 'formik';
import * as Yup from 'yup';
import {
  cleanMessageLog,
  createDataAsync,
  getDataAsync,
  selectFormConfig,
  selectMessage,
  selectStatus,
  updateDataAsync,
  seletedcraetedEnitiyID
} from 'src/slices/dynamicSlice';
import DynamicField from './DynamicField';
import useRefMounted from 'src/hooks/useRefMounted';
import { selectSchema } from 'src/slices/schemaSlice';
import { selectCollectionSetting } from 'src/slices/settingSlice';
const getFieldName = ({ allfieldName, selectedRowData, collectionSetting }) => {
  if (selectedRowData) {
    return collectionSetting?.edit_fields?.length > 0
      ? collectionSetting?.edit_fields
      : allfieldName;
  } else {
    return collectionSetting?.create_fields?.length > 0
      ? collectionSetting?.create_fields
      : allfieldName;
  }
};
const initializeFormValues = ({ schema, fieldNames, selectedRowData }) => {
  if (!schema || !fieldNames) {
    return { initialValues: null, validationSchema: null };
  }

  const initialValues = {};
  const validationSchema = {};
  fieldNames.forEach((item) => {
    const propertyValue = Boolean(
      selectedRowData && selectedRowData[item] !== undefined
    );

    switch (schema[item]?.instance) {
      case 'String':
        initialValues[item] = propertyValue
          ? selectedRowData[item]
          : schema[item]?.enumValues.length > 0
          ? schema[item]?.options?.default || ''
          : '';
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.string().required(`${item} is required`)
          : Yup.string();

        break;

      case 'Array':
        initialValues[item] = propertyValue ? selectedRowData[item] : [];
        // validationSchema[item] = Yup.array().of(
        //   Yup.string().required(`${item} is required`));
        break;

      case 'Boolean':
        initialValues[item] = propertyValue ? selectedRowData[item] : '';
        validationSchema[item] = schema[item]?.options?.require
          ? Yup.boolean().required(`${item} is required`)
          : Yup.boolean();
        break;
      case 'Date':
        initialValues[item] = propertyValue ? selectedRowData[item] : '';
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.date().required(`${item} is required`)
          : Yup.date().nullable(true);
        break;

      case 'Mixed':
        initialValues[item] = propertyValue ? selectedRowData[item] : '';
        break;

      case 'ObjectID':
        initialValues[item] = propertyValue ? selectedRowData[item] : '';
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.object({
              id: Yup.string().required(`${item} is required`)
            })
          : Yup.object({
              id: Yup.string()
            });
        break;
      case 'Number': // Add a case for Number fields
        initialValues[item] = propertyValue ? selectedRowData[item] : '';
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.number().required(`${item} is required`)
          : Yup.number();
        break;
      default:
        break;
    }
  });

  return {
    initialValues,
    validationSchema: Yup.object().shape(validationSchema)
  };
};

const FormComponent = ({
  title,
  handleDialog,
  endPoint,
  selectedRowData = null,
  bulkFormConfig = null,
  handleBack,
  activeStep,
  handleNext
}) => {
  const dispatch = useDispatch();
  let schema = useSelector(selectSchema);
  if (bulkFormConfig) {
    schema = bulkFormConfig.bulkSchema;
  }
  let collectionSetting = useSelector(selectCollectionSetting);
  if (bulkFormConfig) {
    collectionSetting = bulkFormConfig.bulkCollectionSettingData;
  }
  // console.log('from bulk config', bulkFormConfig);
  const { fieldNames: allfieldName, fieldWithObjectID } =
    useSelector(selectFormConfig);

  const fieldNames = getFieldName({
    allfieldName,
    selectedRowData,
    collectionSetting
  });

  const { success, error } = useSelector(selectMessage);
  const status = useSelector(selectStatus);
  const craetedEnitiyId = useSelector(seletedcraetedEnitiyID);
  const isMounted = useRefMounted();
  const { initialValues, validationSchema } = useMemo(
    () =>
      initializeFormValues({
        schema,
        fieldNames,
        selectedRowData,
        bulkFormConfig
      }),
    [schema, fieldNames]
  );

  const handleOnSubmit = async (
    values,
    { setErrors, setStatus, setSubmitting }
  ) => {
    try {
      let data = {};
      fieldNames.forEach((item) => {
        if (schema[item]?.instance === 'ObjectID') {
          data[item] = values[item]?.id || '';
        } else if (
          schema[item]?.instance === 'Array' &&
          Array.isArray(schema[item]?.options?.type) &&
          schema[item]?.options?.type[0]?.ref
        ) {
          data[item] = values[item].map((value) => value.id);
        } else {
          data[item] = values[item];
        }
        // Remove blank fields
        if (data[item] === '') {
          delete data[item];
        }
      });
      if (Object.keys(data).length > 0) {
        if (selectedRowData) {
          dispatch(
            updateDataAsync({
              endPoint,
              data,
              id: selectedRowData.id,
              title
            })
          );
        } else {
          dispatch(createDataAsync({ endPoint, data, title }));
        }
      }
    } catch (err) {
      console.error(err);
      if (isMounted.current) {
        setStatus({ success: false });
        setErrors({ submit: err.message });
        setSubmitting(false);
      }
    }
  };
  useEffect(() => {
    if (success) {
      alert(success, craetedEnitiyId);
      dispatch(
        getDataAsync({
          select: allfieldName,
          endPoint,
          populate: fieldWithObjectID,
          pagination: true
        })
      );
      dispatch(cleanMessageLog());
      handleDialog();
      handleNext();
    }

    if (error) {
      alert(error);
      dispatch(cleanMessageLog());
    }
  }, [success, error, dispatch]);
  return (
    <>
      <Box
        sx={{
          p: 3,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Typography variant="h4" gutterBottom>
          {selectedRowData ? 'Update' : 'Add New'} {title}
        </Typography>
        <Typography variant="subtitle2">
          Fill in the fields below to{' '}
          {selectedRowData ? 'Update' : 'create and add a new'} {title} to the
          site
        </Typography>
      </Box>
      {!initialValues || !validationSchema ? (
        <CircularProgress />
      ) : (
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleOnSubmit}
          flushSync
        >
          {({
            errors,
            handleBlur,
            handleSubmit,
            setFieldValue,
            touched,
            values
          }) => (
            <>
              <form onSubmit={handleSubmit}>
                <Box
                  dividers
                  sx={{
                    p: 3,
                    display: 'flex',

                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <Grid container spacing={3}>
                    <Grid item xs={12} lg={12}>
                      <Grid container spacing={3}>
                        <Box
                          dividers
                          sx={{
                            p: 3
                          }}
                        >
                          <Grid container spacing={3}>
                            <Grid item xs={12} lg={12}>
                              <Grid container spacing={3}>
                                {fieldNames.map((fieldName, index) => (
                                  <DynamicField
                                    key={`${index}_${fieldName}_checkfield`}
                                    handleBlur={handleBlur}
                                    setFieldValue={setFieldValue}
                                    touched={touched}
                                    values={values}
                                    fieldName={fieldName}
                                    schema={schema}
                                    // index={index}
                                    errors={errors}
                                    selectedRowData={selectedRowData}
                                  />
                                ))}
                              </Grid>
                            </Grid>
                          </Grid>
                        </Box>
                      </Grid>
                    </Grid>
                  </Grid>
                </Box>
                <Box
                  sx={{
                    p: 3,
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <Button
                    variant="contained"
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    sx={{ mr: 1 }}
                    color="secondary"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    startIcon={
                      selectedRowData ? (
                        status.updateData ? (
                          <CircularProgress size="1rem" />
                        ) : null
                      ) : status.createData ? (
                        <CircularProgress size="1rem" />
                      ) : null
                    }
                    disabled={
                      selectedRowData ? status.updateData : status.createData
                    }
                    variant="contained"
                  >
                    {selectedRowData ? 'Update' : 'Add new'} {title}
                  </Button>
                </Box>
                {/*
                <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                  <Button
                    color="inherit"
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    sx={{ mr: 1 }}
                  >
                    Back
                  </Button>
                  <Box sx={{ flex: '1 1 auto' }} />

                  <Button onClick={handleNext}>
                    {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                  </Button>
                </Box> */}
              </form>
            </>
          )}
        </Formik>
      )}
    </>
  );
};

export default FormComponent;
