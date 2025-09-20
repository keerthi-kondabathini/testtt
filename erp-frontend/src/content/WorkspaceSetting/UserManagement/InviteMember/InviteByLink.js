import * as React from 'react';
import {
  Stack,
  Button,
  IconButton,
  Tooltip,
  InputAdornment
} from '@mui/material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import FileCopyOutlinedIcon from '@mui/icons-material/FileCopyOutlined';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import CustomSelectFieldWithLabel from 'src/components/CustomFields/CustomSelectFieldWithLabel';
import { useSelector } from 'react-redux';
import { selectDepartmentData } from 'src/slices/departmentSlice';
import useWorkspaceInvite from 'src/components/CustomFields/useWorkspaceInvite';

const InviteByLink = ({ invitaionLink, setInvitaionLink }) => {
  const { departments } = useSelector(selectDepartmentData);
  const { isSubmitting, handleInvite } = useWorkspaceInvite();

  const initialValues = {
    department: '',
    is_one_time_link: true
  };

  const handleResponse = (response) => {
    console.log(response, 'handleResponse');
    setInvitaionLink(response.invitation_link);
  };

  const handleCopyEmail = () => {
    navigator.clipboard
      .writeText(invitaionLink)
      .then(() => {
        console.log(invitaionLink);
      })
      .catch((error) => {
        console.error('Failed to copy email: ', error);
      });
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={(values) => {
        handleInvite(values, handleResponse);
      }}
    >
      {({ values, handleChange }) => (
        <Form noValidate autoComplete="off">
          <Stack spacing={2}>
            {invitaionLink ? (
              <CustomTextField
                disabled
                value={invitaionLink}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="start">
                      <Tooltip title={'Copy'}>
                        <IconButton
                          onClick={handleCopyEmail}
                          aria-label="copy email"
                        >
                          <FileCopyOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </InputAdornment>
                  )
                }}
              />
            ) : (
              <>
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
                  {isSubmitting ? 'Generating....' : 'Generate Link'}
                </Button>
              </>
            )}
          </Stack>
        </Form>
      )}
    </Formik>
  );
};

export default InviteByLink;
