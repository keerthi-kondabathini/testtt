import React, { useState } from 'react';
import {
  TextField,
  Button,
  Typography,
  Box,
  IconButton,
  InputAdornment,
  Card,
  Container,
  CircularProgress
} from '@mui/material';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { authApi } from 'src/mocks/auth';
import Logo from 'src/components/LogoSign';
import { useTranslation } from 'react-i18next';
import md5 from 'md5';

const ResetPassword = () => {
  const { code } = useParams();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { t } = useTranslation();

  const validationSchema = Yup.object({
    password: Yup.string()
      .min(8, 'Password must be at least 8 characters long')
      .required('Password field is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Confirm password field is required')
  });

  const formik = useFormik({
    initialValues: {
      password: '',
      confirmPassword: ''
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response = await authApi.resetPassword({
          code,
          newPassword: md5(values.password)
        });
        // console.log(response, 'resetpassword');

        if (response.status === 'SUCCESS') {
          toast.success('Password updated successfully');
          formik.resetForm();
          navigate('/login', { replace: true });
        } else {
          toast.warning('Invalid code');
          formik.resetForm();
          navigate('/login', { replace: true });
        }
      } catch (error) {
        console.log(error);
        toast.error('Failed to reset password');
      } finally {
        setLoading(false);
      }
    }
  });

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    formik;

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleClickShowConfirmPassword = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{ height: '100vh', width: '100%' }}
        display="flex"
        flexDirection="column"
        gap={3}
        justifyContent={'center'}
        alignItems="center"
      >
        <Box>
          <Logo />
        </Box>
        <Card
          sx={{
            mt: 3,
            mb: 2,
            px: 4,
            pt: 5,
            pb: 3,
            maxWidth: 500,
            backgroundColor: '#ffffff',
            boxShadow: 3
            //borderRadius: 3
          }}
        >
          <Box>
            <Typography
              variant="h3"
              sx={{
                mb: 1
              }}
            >
              {t('Create New Password')}
            </Typography>
            <Typography
              variant="h4"
              color="text.secondary"
              fontWeight="normal"
              sx={{
                mb: 3
              }}
            >
              {t('Fill in the fields below to create a new password.')}
            </Typography>
          </Box>
          <form onSubmit={handleSubmit}>
            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              fullWidth
              margin="normal"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.password && Boolean(errors.password)}
              helperText={touched.password && errors.password}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleClickShowPassword} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <TextField
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              variant="outlined"
              fullWidth
              margin="normal"
              name="confirmPassword"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.confirmPassword && Boolean(errors.confirmPassword)}
              helperText={touched.confirmPassword && errors.confirmPassword}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleClickShowConfirmPassword}
                      edge="end"
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <Button
              sx={{ mt: 1 }}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={'1rem'} /> : ''}
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
            >
              {t('Submit')}
            </Button>
          </form>
        </Card>
      </Box>
    </Container>
  );
};

export default ResetPassword;

// import React, { useState } from 'react';
// import { TextField, Button, Typography, Box, IconButton, InputAdornment } from '@mui/material';
// import { toast } from 'react-toastify';
// import { useNavigate, useParams } from 'react-router-dom';
// import { Visibility, VisibilityOff } from '@mui/icons-material';
// import { authApi } from 'src/mocks/auth';
// const ResetPassword = () => {
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [errorMessage, setErrorMessage] = useState('');
//   const [confirmErrorMessage, setConfirmErrorMessage] = useState('')
//   const {code} = useParams()
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const navigate= useNavigate()
//   const validatePassword = (password) => {
//     return password.length >= 8;
//   };

//   const validateConfirmPassword = (password, confirmPassword) => {
//     return password === confirmPassword;
//   };

//   const handlePasswordChange = (e) => {
//     const newPassword = e.target.value;
//     setPassword(newPassword);
//     if (validatePassword(newPassword)) {
//       setErrorMessage('');
//     } else {
//       setErrorMessage('Password must be at least 8 characters long');
//     }

//     if (validateConfirmPassword(newPassword, confirmPassword)) {
//       setConfirmErrorMessage('');
//     } else {
//       setConfirmErrorMessage('Passwords do not match');
//     }
//   };

//   const handleConfirmPasswordChange = (e) => {
//     const newConfirmPassword = e.target.value;
//     setConfirmPassword(newConfirmPassword);
//     if (validateConfirmPassword(password, newConfirmPassword)) {
//       setConfirmErrorMessage('');
//     } else {
//       setConfirmErrorMessage('Passwords do not match');
//     }
//   };
//   const handleClickShowPassword = () => {
//     setShowPassword((prev) => !prev);
//   };

//   const handleClickShowConfirmPassword = () => {
//     setShowConfirmPassword((prev) => !prev);
//   };
//   const handleSubmit = async(e) => {
//     e.preventDefault();
//     if (validatePassword(password) && validateConfirmPassword(password, confirmPassword)) {
//       try{
//         const response = await authApi.resetPassword({ code, newPassword: password });
//         console.log(response,"resetpassword")
//         if(response.status="SUCCESS"){
//              toast.success('Password updated successfully')
//         setPassword('')
//         setConfirmPassword('')
//         navigate('/login',{replace:true})
//         }
//         if(response.status === "FAILURE"){
//             toast.warning("Invalid code")
//             setPassword('')
//         setConfirmPassword('')
//             navigate('/login',{replace:true})
//         }
//       }
//       catch(error){
//         console.log(error)
//       }
//     } else {
//       toast.warning('Please make sure the passwords match and are at least 8 characters long');
//     }
//   };

//   return (
//     <Box sx={{height: "100vh", width: "100%" }} display="flex" justifyContent="center" alignItems="center">
//       <Box sx={{ maxWidth: 400, backgroundColor: '#ffffff', p: 3, boxShadow: 3,borderRadius:5 }}>
//         <form onSubmit={handleSubmit}>
//           <Typography variant="h5" gutterBottom fontWeight={'bold'} color={'primary'} fontSize={21}>
//             Create New Password
//           </Typography>
//           <TextField
//             label="Password"
//             type={showPassword ? 'text' : 'password'}
//             variant="outlined"
//             fullWidth
//             margin="normal"
//             value={password}
//             onChange={handlePasswordChange}
//             error={!!errorMessage}
//             helperText={errorMessage}
//             InputProps={{
//               endAdornment: (
//                 <InputAdornment position="end">
//                   <IconButton onClick={handleClickShowPassword} edge="end">
//                     {showPassword ? <VisibilityOff /> : <Visibility />}
//                   </IconButton>
//                 </InputAdornment>
//               ),
//             }}
//           />
//           <TextField
//             label="Confirm Password"
//             type={showConfirmPassword ? 'text' : 'password'}
//             variant="outlined"
//             fullWidth
//             margin="normal"
//             value={confirmPassword}
//             onChange={handleConfirmPasswordChange}
//             error={!!confirmErrorMessage}
//             helperText={confirmErrorMessage}
//             InputProps={{
//               endAdornment: (
//                 <InputAdornment position="end">
//                   <IconButton onClick={handleClickShowConfirmPassword} edge="end">
//                     {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
//                   </IconButton>
//                 </InputAdornment>
//               ),
//             }}
//           />
//           <Button type="submit" variant="contained" color="primary" fullWidth>
//             Submit
//           </Button>
//         </form>
//       </Box>
//     </Box>
//   );
// };

// export default ResetPassword;
