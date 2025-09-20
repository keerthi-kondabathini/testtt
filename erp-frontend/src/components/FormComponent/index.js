import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Button,
  CircularProgress,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Typography
} from '@mui/material';
import { Formik } from 'formik';
import {
  cleanMessageLog,
  getDataAsync,
  selectDynamicPageConfig,
  selectMessage,
  selectStatus
} from 'src/slices/dynamicSlice';
import useRefMounted from 'src/hooks/useRefMounted';
import {
  getFieldName,
  handleOnSubmit,
  initializeFormValues
} from 'src/services/DynamicFormService';
import GetFieldBasedOnSchema from '../GetFieldBasedOnSchema';
const FormComponent = ({
  title,
  handleDialog,
  endPoint,
  selectedRowData = null,
  bulkFormConfig = null
}) => {
  const dispatch = useDispatch();
  let { entitySetting, schema } = useSelector(selectDynamicPageConfig);
  if (bulkFormConfig) {
    schema = bulkFormConfig.bulkSchema;
  }
  console.log(schema, 'schema');
  if (bulkFormConfig) {
    entitySetting = bulkFormConfig.bulkCollectionSettingData;
  }
  const { fieldNames: allfieldName, populateString } = useSelector(
    selectDynamicPageConfig
  );
  const fieldNames = useMemo(() => {
    return getFieldName({ allfieldName, selectedRowData, entitySetting });
  }, [entitySetting, selectedRowData, allfieldName]);

  const { success, error, isOptionCreate = false } = useSelector(selectMessage);
  const status = useSelector(selectStatus);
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
  useEffect(() => {
    if (success) {
      alert(success);
      if (!isOptionCreate) {
        dispatch(
          getDataAsync({
            select: allfieldName,
            endPoint,
            populate: populateString,
            pagination: true
          })
        );
        dispatch(cleanMessageLog());
        handleDialog();
      }
    }

    if (error) {
      alert(error);
      dispatch(cleanMessageLog());
    }
  }, [success, error, dispatch]);
  return (
    <>
      <DialogTitle
        sx={{
          p: 2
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
      </DialogTitle>
      {!initialValues || !validationSchema ? (
        <CircularProgress />
      ) : (
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values, formikBag) =>
            handleOnSubmit(values, formikBag, {
              dispatch,
              fieldNames,
              schema,
              selectedRowData,
              endPoint,
              title,
              isMounted
            })
          }
          // flushSync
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
                <DialogContent
                  dividers
                  sx={{
                    p: 3
                  }}
                >
                  <Grid container spacing={3}>
                    <Grid item xs={12} lg={12}>
                      <Grid container spacing={3}>
                        <Grid item xs={12} lg={12}>
                          <Grid container spacing={3}>
                            {fieldNames.map((fieldName, index) => (
                              <Grid
                                item
                                xs={12}
                                md={
                                  schema[fieldName]?.instance === 'Array' &&
                                  schema[fieldName]?.$embeddedSchemaType
                                    ?.schema &&
                                  Object.keys(
                                    schema[fieldName]?.$embeddedSchemaType
                                      ?.schema?.paths
                                  )?.length > 0
                                    ? 12
                                    : 6
                                }
                                key={`${index}_${fieldName}_checkfield`}
                              >
                                {/* <DynamicField
                                  handleBlur={handleBlur}
                                  setFieldValue={setFieldValue}
                                  touched={touched}
                                  values={values}
                                  fieldName={fieldName}
                                  schema={schema}
                                  errors={errors}
                                  selectedRowData={selectedRowData}
                                /> */}
                                <GetFieldBasedOnSchema
                                  name={fieldName}
                                  fieldName={fieldName}
                                  entitySetting={entitySetting}
                                  schema={schema}
                                  value={values[fieldName]}
                                  error={errors[fieldName]}
                                  touched={touched[fieldName]}
                                />
                              </Grid>
                            ))}
                          </Grid>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </DialogContent>
                <DialogActions
                  sx={{
                    p: 2
                  }}
                >
                  <Button
                    disabled={
                      selectedRowData ? status.updateData : status.createData
                    }
                    color="secondary"
                    onClick={handleDialog}
                  >
                    Cancel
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
                </DialogActions>
              </form>
            </>
          )}
        </Formik>
      )}
    </>
  );
};

export default FormComponent;
