import { Button, CircularProgress, Grid, Stack } from '@mui/material';
import { Formik } from 'formik';
import GetFieldBasedOnSchema from 'src/components/GetFieldBasedOnSchema';
import useFormLogic from './useFormLogic';
const DrawerEditForm = ({ entity, currentItem, entitySetting, schema }) => {
  const {
    fieldNames,
    isSubmitting,
    initialValues,
    validationSchema,
    handleFormSubmit
  } = useFormLogic({ entity, currentItem, entitySetting, schema });

  if (!initialValues || !validationSchema) return <CircularProgress />;
  return (
    <Stack p={2}>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleFormSubmit}
      >
        {({ errors, handleSubmit, touched, values }) => (
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              {fieldNames.map((fieldName, index) => (
                <Grid
                  item
                  xs={12}
                  md={
                    schema[fieldName]?.instance === 'Array' &&
                    schema[fieldName]?.$embeddedSchemaType?.schema &&
                    Object.keys(
                      schema[fieldName]?.$embeddedSchemaType?.schema?.paths
                    )?.length > 0
                      ? 12
                      : schema[fieldName]?.instance === 'String' &&
                        schema[fieldName]?.options?.max === null
                      ? 12
                      : schema[fieldName]?.instance === 'Object'
                      ? 12
                      : 6
                  }
                  key={`${index}_${fieldName}_checkfield`}
                >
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
            <Grid item xs={12} mt={1}>
              <Button
                type="submit"
                startIcon={isSubmitting && <CircularProgress size="1rem" />}
                disabled={isSubmitting}
                variant="contained"
              >
                Save
              </Button>
            </Grid>
          </form>
        )}
      </Formik>
    </Stack>
  );
};

export default DrawerEditForm;
