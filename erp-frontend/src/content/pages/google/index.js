/* eslint-disable no-undef */
import { Box, LinearProgress } from '@mui/material';
import axios from 'axios';
import { useEffect, useLayoutEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  cleanMessageLog,
  googleLogin,
  selectMessage,
  selectWorkspaceName
} from 'src/slices/authSlice';

const GoogleLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { success, error } = useSelector(selectMessage);
  const workspaceName = useSelector(selectWorkspaceName);
  let [searchParams, setSearchParams] = useSearchParams();
  const codeData = searchParams.get('code');
  //

  const callGoogleLogin = async () => {
    const invitationCode = localStorage.getItem('invitation_code');
    let URL = `${process.env.REACT_APP_BASE_URL}/auth/google/callback?code=${codeData}`;
    try {
      if (invitationCode) {
        URL += `&invitation_code=${invitationCode}`;
      }
      const { data } = await axios.get(URL);
      console.log(data);
      localStorage.removeItem('invitation_code');
      if (data?.status === 'SUCCESS') {
        await dispatch(googleLogin(data));
        navigate('/dashboard');
      } else {
        toast.error('Google Authentication Failed');
        navigate('/');
      }
    } catch (e) {
      navigate('/');
    }
  };

  useLayoutEffect(() => {
    callGoogleLogin();
  }, []);

  // useEffect(() => {
  //   callGoogleLogin();
  // }, []);

  useEffect(() => {
    if (success) {
      alert(success);
      dispatch(cleanMessageLog());
      if (workspaceName) {
        navigate('/');
      } else {
        if (process.env.REACT_APP_PLATFORM === 'admin') {
          navigate('/');
        }
        navigate('/joinWorkspace');
      }
    }

    if (error) {
      alert(error);
      dispatch(cleanMessageLog());
    }
  }, [success, error, dispatch, navigate]);
  return (
    <>
      <Box sx={{ width: '100%' }}>
        <LinearProgress />
      </Box>
    </>
  );
};
export default GoogleLogin;
