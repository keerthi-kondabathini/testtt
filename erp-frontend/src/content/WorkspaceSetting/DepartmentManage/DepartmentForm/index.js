import {
  Button,
  Stack,
  Typography,
  CircularProgress,
  Grid
} from '@mui/material';
import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import ColorPickerField from 'src/components/CustomFields/ColorPickerField';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import {
  createDepartmentAsync,
  deleteDepartmentAsync,
  refreshDepartmentSlice,
  selectDepartmentData,
  updateDepartmentAsync
} from 'src/slices/departmentSlice';
import ModuleGroup from './ModuleGroup';
import AllModules from './AllModules';
import Scrollbar from 'src/components/Scrollbar';
import { selectModules } from 'src/slices/moduleSlice';

const endPoint = 'departments';
const groupModulesByTags = (modules) => {
  return modules.reduce((groups, module) => {
    module.tags.forEach((tag) => {
      if (!groups[tag]) {
        groups[tag] = [];
      }
      groups[tag].push(module);
    });
    return groups;
  }, {});
};
const DepartmentForm = ({ currentDepartment = null, handleModal }) => {
  const dispatch = useDispatch();
  const { status, isSubmitted } = useSelector(selectDepartmentData);
  const { modules } = useSelector(selectModules);

  const initialValues = useMemo(
    () => ({
      name: currentDepartment?.name || '',
      modules: currentDepartment?.modules || [],
      color_code: currentDepartment?.color_code || { rgb: '' }
    }),
    [currentDepartment]
  );

  const validationSchema = useMemo(
    () =>
      Yup.object({
        name: Yup.string().required('Name is required'),
        modules: Yup.array(),
        color_code: Yup.object()
      }),
    []
  );

  const handleDelete = () => {
    dispatch(deleteDepartmentAsync({ endPoint, id: currentDepartment.id }));
  };

  const groupedModules = useMemo(() => groupModulesByTags(modules), [modules]);

  useEffect(() => {
    if (isSubmitted) {
      handleModal();
    }
    return () => dispatch(refreshDepartmentSlice());
  }, [dispatch, isSubmitted]);
  return (
    <>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          if (currentDepartment) {
            dispatch(
              updateDepartmentAsync({
                endPoint,
                data: values,
                id: currentDepartment.id
              })
            );
          } else {
            dispatch(createDepartmentAsync({ endPoint, data: values }));
          }
        }}
      >
        {({ values, setFieldValue, handleChange, touched, errors }) => (
          <Form>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <Stack direction={'row'} spacing={1}>
                  <CustomTextField
                    name={'name'}
                    label={'Name'}
                    size="small"
                    value={values?.name}
                    onChange={handleChange}
                    error={errors['name']}
                    touched={touched['name']}
                  />
                  <ColorPickerField
                    title="Choose color"
                    color={values?.color_code?.rgb}
                    onChange={(color) => setFieldValue('color_code', color)}
                  />
                </Stack>
              </Grid>
              <Grid item xs={12} mt={1.5}>
                <Typography variant="subtitle1">Choose Modules</Typography>
              </Grid>
              <Grid item xs={12}>
                <Scrollbar maxHeight={300}>
                  <Grid container spacing={1}>
                    <Grid item xs={12} md={8}>
                      <Stack spacing={1}>
                        {Object.keys(groupedModules).map((tag) => (
                          <ModuleGroup
                            key={tag}
                            groupedModule={groupedModules[tag]}
                            tag={tag}
                          />
                        ))}
                      </Stack>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <AllModules />
                    </Grid>
                  </Grid>
                </Scrollbar>
              </Grid>
              <Grid item xs={12}>
                <Stack direction={'row'} spacing={1} p={1}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="small"
                    disabled={
                      status?.createDepartment ||
                      status?.updateDepartment ||
                      status?.deleteDepartment
                    }
                    startIcon={
                      (status?.createDepartment ||
                        status?.updateDepartment) && (
                        <CircularProgress size={'1rem'} />
                      )
                    }
                  >
                    Save
                  </Button>
                  {currentDepartment && (
                    <Button
                      variant="contained"
                      size="small"
                      color="error"
                      onClick={handleDelete}
                      startIcon={
                        status?.deleteDepartment && (
                          <CircularProgress size={'1rem'} />
                        )
                      }
                      disabled={
                        status?.createDepartment ||
                        status?.updateDepartment ||
                        status?.deleteDepartment
                      }
                    >
                      Delete
                    </Button>
                  )}
                </Stack>
              </Grid>
            </Grid>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default DepartmentForm;
