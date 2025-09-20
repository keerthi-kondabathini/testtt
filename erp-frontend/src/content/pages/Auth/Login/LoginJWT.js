/* eslint-disable no-undef */
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Divider,
  FormControlLabel,
  FormHelperText,
  Link,
  TextField,
  Typography,
  styled
} from '@mui/material';
import { Formik } from 'formik';
import md5 from 'md5';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import useRefMounted from 'src/hooks/useRefMounted';
import {
  cleanMessageLog,
  loginAsync,
  selectMessage
} from 'src/slices/authSlice';
import * as Yup from 'yup';
import ForgotPasswordModal from '../ChangePassword/ForgotPasswordModal';
const ImgWrapper = styled('img')(
  ({ theme }) => `
    margin-right: ${theme.spacing(1)};
`
);

const LoginJWT = () => {
  const isMounted = useRefMounted();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { success, error } = useSelector(selectMessage);
  const [openModal, setOpenModal] = useState(false);

  const handleOnSubmit = async (
    values,
    { setErrors, setStatus, setSubmitting, resetForm }
  ) => {
    try {
      const hashedPassword = md5(values.password);
      await dispatch(
        loginAsync({ email: values.email, password: hashedPassword })
      );
    } catch (err) {
      console.error(err);
      if (isMounted.current) {
        setStatus({ success: false });
        setErrors({ submit: err.message });
        setSubmitting(false);
      }
    }
  };

  const handleGoogleClick = async () => {
    try {
      window.location.href = `${process.env.REACT_APP_BASE_URL}/admin/auth/login/google`;
    } catch (err) {
      console.error(err);
    }
  };
  //const handleOpen = () => setOpenModal(true);

  const handleMicrosoftClick = async () => {
    try {
      window.location.href = `${process.env.REACT_APP_BASE_URL}/admin/auth/login/microsoft`;
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (success) {
      dispatch(cleanMessageLog());
      navigate('/');
    }

    if (error) {
      dispatch(cleanMessageLog());
    }
  }, [success, error, dispatch, navigate]);
  return (
    <>
      <Formik
        initialValues={{
          email: '',
          password: '',
          terms: true,
          submit: null
        }}
        validationSchema={Yup.object().shape({
          email: Yup.string()
            .email(t('The email must be a valid email address'))
            .max(255)
            .required(t('The email field is required')),
          password: Yup.string()
            .max(255)
            .required(t('The password field is required')),
          terms: Yup.boolean().oneOf(
            [true],
            t('You must agree to our terms and conditions')
          )
        })}
        onSubmit={handleOnSubmit}
      >
        {({
          errors,
          handleBlur,
          handleChange,
          handleSubmit,
          isSubmitting,
          touched,
          values
        }) => (
          <form noValidate onSubmit={handleSubmit}>
            <TextField
              error={Boolean(touched.email && errors.email)}
              fullWidth
              margin="normal"
              autoFocus
              helperText={touched.email && errors.email}
              label={t('Email')}
              name="email"
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.email}
              variant="outlined"
            />
            <TextField
              error={Boolean(touched.password && errors.password)}
              fullWidth
              margin="normal"
              helperText={touched.password && errors.password}
              label={t('Password')}
              name="password"
              onBlur={handleBlur}
              onChange={handleChange}
              type="password"
              value={values.password}
              variant="outlined"
            />
            <Box
              alignItems="center"
              display={{ xs: 'block', md: 'flex' }}
              justifyContent="space-between"
            >
              <Box display={{ xs: 'block', md: 'flex' }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={values.terms}
                      name="terms"
                      color="primary"
                      onChange={handleChange}
                    />
                  }
                  label={
                    <>
                      <Typography variant="body2">
                        {t('I accept the')}{' '}
                        <Link component="a" href="#">
                          {t('terms and conditions')}
                        </Link>
                        .
                      </Typography>
                    </>
                  }
                />
              </Box>
              <Button variant="text">
                <b onClick={() => setOpenModal(true)}>
                  {t('Forgot password?')}
                </b>
                <ForgotPasswordModal
                  setOpenModal={setOpenModal}
                  openModal={openModal}
                />
              </Button>
              {/* <ForgotPasswordModal setOpenModal={setOpenModal} openModal={openModal}/> */}
            </Box>

            {Boolean(touched.terms && errors.terms) && (
              <FormHelperText error>{errors.terms}</FormHelperText>
            )}

            <Button
              sx={{
                mt: 3
              }}
              color="primary"
              startIcon={isSubmitting ? <CircularProgress size="1rem" /> : null}
              disabled={isSubmitting}
              type="submit"
              fullWidth
              size="large"
              variant="contained"
            >
              {t('Sign in')}
            </Button>
            <Divider
              sx={{
                mt: 4,
                mb: 2
              }}
            >
              {t('or')}
            </Divider>
          </form>
        )}
      </Formik>
      <Button
        fullWidth
        onClick={handleGoogleClick}
        size="large"
        variant="outlined"
      >
        <ImgWrapper alt="Google" src="/static/images/logo/google.svg" />
        SignIn in with Google
      </Button>
      <Button
        fullWidth
        onClick={handleMicrosoftClick}
        size="large"
        variant="outlined"
        sx={{
          marginTop: '10px',
          display: 'inline-flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <img
          alt="Google"
          src="/static/images/logo/microsoft.svg"
          style={{ 'padding-right': '8px', width: '25px', height: '25px' }}
        />
        SignIn in with Microsoft
      </Button>
    </>
  );
};

export default LoginJWT;
