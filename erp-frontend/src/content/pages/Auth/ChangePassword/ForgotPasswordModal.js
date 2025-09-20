import React, { useState } from 'react';
import {
  Box,
  Button,
  Modal,
  TextField,
  Typography,
  Container,
  Card,
  CircularProgress
} from '@mui/material';
import { toast } from 'react-toastify';
import { authApi } from 'src/mocks/auth';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useTranslation } from 'react-i18next';

const ForgotPasswordModal = ({ openModal, setOpenModal }) => {
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required')
  });

  const formik = useFormik({
    initialValues: {
      email: ''
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response = await authApi.forgetPassword({ email: values.email });

        if (response.status === 'SUCCESS') {
          toast.success('Reset Password link is sent to your email');
          formik.resetForm();
          setOpenModal(false);
        }
      } catch (error) {
        console.log(error);
        toast.error('Failed to send reset password link');
      } finally {
        setLoading(false);
      }
    }
  });

  const { values, handleChange, handleBlur, touched, errors, handleSubmit } =
    formik;

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%', // Set width to 90% of the viewport width
    maxWidth: 450, // Example: set max width to 450px
    bgcolor: 'background.paper',
    border: 'none',
    py: 1.5,
    px: 2
    //borderRadius: 2,
  };

  return (
    <Modal
      open={openModal}
      onClose={() => setOpenModal(false)}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Container maxWidth="sm">
        <Card sx={modalStyle}>
          <Box>
            <Typography variant="h2" sx={{ mb: 1, mt: 3 }}>
              {t('Confirm your Email id')}
            </Typography>
            <Typography
              variant="h4"
              color="text.secondary"
              fontWeight="normal"
              sx={{ mb: 3 }}
            >
              {t('Fill in the fields below to confirm your email address.')}
            </Typography>
          </Box>
          <Box textAlign="center" mt={2}>
            <form onSubmit={handleSubmit}>
              <TextField
                id="outlined-required"
                label="Email"
                margin="normal"
                variant="outlined"
                placeholder="Enter your Email"
                fullWidth
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
              />
              <br />
              <Box mt={2}>
                <Button
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={'1rem'} /> : ''}
                  type="submit"
                  variant="contained"
                  fullWidth
                >
                  {t('Submit')}
                </Button>
              </Box>
            </form>
          </Box>
        </Card>
      </Container>
    </Modal>
  );
};

export default ForgotPasswordModal;
