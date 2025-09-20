import {
  Button,
  Checkbox,
  CircularProgress,
  Divider,
  FormControlLabel,
  FormHelperText,
  Link,
  Typography,
  styled
} from '@mui/material';
import { Formik } from 'formik';
import md5 from 'md5';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import useRefMounted from 'src/hooks/useRefMounted';
import {
  cleanMessageLog,
  registerAsync,
  selectMessage
} from 'src/slices/authSlice';
import * as Yup from 'yup';

const ImgWrapper = styled('img')(
  ({ theme }) => `
    margin-right: ${theme.spacing(1)};
`
);

function RegisterJWT() {
  // const { register } = useAuth();
  const { id } = useParams();
  const { t } = useTranslation();
  const { search } = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isMountedRef = useRefMounted();
  const { success, error } = useSelector(selectMessage);

  // Extract email from URL
  const query = new URLSearchParams(search);
  const emailFromUrl = query.get('email');

  useEffect(() => {
    if (success) {
      dispatch(cleanMessageLog());
      navigate('/login');
    }
    if (error) {
      dispatch(cleanMessageLog());
    }
  }, [success, error, dispatch]);

  const handleGoogleClick = async () => {
    try {
      if (id) {
        localStorage.setItem('invitation_code', id);
      }
      // eslint-disable-next-line no-undef
      window.location.href = `${process.env.REACT_APP_BASE_URL}/admin/auth/login/google`;
    } catch (err) {
      console.error(err);
    }
  };

  const handleMicrosoftClick = async () => {
    try {
      if (id) {
        localStorage.setItem('invitation_code', id);
      }
      // eslint-disable-next-line no-undef
      window.location.href = `${process.env.REACT_APP_BASE_URL}/admin/auth/login/microsoft`;
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Formik
        initialValues={{
          email: emailFromUrl || '',
          name: '',
          password: '',
          terms: false,
          submit: null
        }}
        validationSchema={Yup.object().shape({
          email: Yup.string()
            .email(t('The email provided should be a valid email address'))
            .max(255)
            .required(t('The email field is required')),
          name: Yup.string().max(255).required(t('The name field is required')),
          password: Yup.string()
            .min(8)
            .max(255)
            .required(t('The password field is required')),
          terms: Yup.boolean().oneOf(
            [true],
            t('You must agree to our terms and conditions')
          )
        })}
        onSubmit={async (
          values,
          { setErrors, setStatus, setSubmitting, resetForm }
        ) => {
          try {
            // await register(values.email, values.name, values.password);
            let data = {
              email: values.email,
              password: md5(values.password),
              // username: values.username,
              name: values.name
            };
            if (id) {
              data = { ...data, invitation_code: id };
            }
            await dispatch(registerAsync(data));
            if (isMountedRef.current) {
              setStatus({ success: true });
              setSubmitting(false);
              resetForm();
            }
          } catch (err) {
            console.error(err);
            setStatus({ success: false });
            setErrors({ submit: err.message });
            setSubmitting(false);
          }
        }}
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
            <CustomTextField
              onBlur={handleBlur}
              onChange={handleChange}
              margin="normal"
              value={values.name}
              fullWidth
              name="name"
              label={t('Name')}
              error={errors.name}
              touched={touched.name}
            />
            <CustomTextField
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.email}
              margin="normal"
              fullWidth
              name="email"
              label={t('Email')}
              error={errors.email}
              touched={touched.email}
              InputProps={{
                readOnly: emailFromUrl ? true : false
              }}
            />
            <CustomTextField
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.password}
              fullWidth
              margin="normal"
              type="password"
              name="password"
              label={t('Password')}
              error={errors.password}
              touched={touched.password}
            />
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
              {t('Create your account')}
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
        SignUp in with Google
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
}

export default RegisterJWT;
