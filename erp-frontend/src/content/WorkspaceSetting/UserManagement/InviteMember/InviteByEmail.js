import * as React from 'react';
import { Stack, Button } from '@mui/material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import CustomSelectFieldWithLabel from 'src/components/CustomFields/CustomSelectFieldWithLabel';
import { useSelector } from 'react-redux';
import { selectDepartmentData } from 'src/slices/departmentSlice';
import useWorkspaceInvite from 'src/components/CustomFields/useWorkspaceInvite';

const InviteByEmail = ({ handleOpenModal }) => {
  const { departments } = useSelector(selectDepartmentData);
  const { isSubmitting, handleInvite } = useWorkspaceInvite();

  const initialValues = {
    email: '',
    department: ''
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required')
  });

  const handleResponse = () => {
    handleOpenModal();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        handleInvite(values, handleResponse);
      }}
    >
      {({ touched, errors, handleBlur, values, handleChange }) => (
        <Form noValidate autoComplete="off">
          <Stack spacing={2}>
            <CustomTextField
              label="Email"
              name="email"
              value={values.email}
              onChange={handleChange}
              touched={touched.email}
              error={errors.email}
              onBlur={handleBlur}
              placeholder="Type email addresses here, e.g., johndoe@gmail.com"
            />
            <CustomSelectFieldWithLabel
              label="Select Departments"
              name="department"
              value={values.department}
              onChange={handleChange}
              options={departments.map((department) => ({
                value: department.id,
                label: department.name
              }))}
              fullWidth
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ alignSelf: 'flex-start' }}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending....' : 'Send Invitation'}
            </Button>
          </Stack>
        </Form>
      )}
    </Formik>
  );
};

export default InviteByEmail;
