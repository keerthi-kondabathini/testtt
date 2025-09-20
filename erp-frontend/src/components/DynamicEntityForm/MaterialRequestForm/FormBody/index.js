import { Formik } from 'formik';
import { CircularProgress, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import useDynamicFormLogic from 'src/hooks/useDynamicFormLogic';
import MaterialTab from './MaterialTab';

const FormBody = ({ currentItem, setCurrentItem }) => {
  const { initialValues, validationSchema, handleFormSubmit } =
    useDynamicFormLogic({
      currentItem,
      isCustomForm: true
    });

  if (!initialValues || !validationSchema) return <CircularProgress />;

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleFormSubmit}
    >
      {({ handleSubmit }) => (
        <>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <MaterialTab
                  currentItem={currentItem}
                  setCurrentItem={setCurrentItem}
                />
              </Grid>
            </Grid>
          </form>
        </>
      )}
    </Formik>
  );
};

FormBody.propTypes = {
  currentItem: PropTypes.object,
  setCurrentItem: PropTypes.func
};

export default FormBody;
