import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { emailRequestApi } from 'src/mocks/email';
import { useDispatch, useSelector } from 'react-redux';

import { loginEmailAsync, isEmailUserConnected } from 'src/slices/emailSlice';

const GoogleEmail = () => {
  let [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const connectedUser = useSelector(isEmailUserConnected);
  const codeData = searchParams.get('code');
  useEffect(() => {
    dispatch(loginEmailAsync(codeData));
    if (isEmailUserConnected) {
      navigate('/client-emails');
    }
  }, [codeData, dispatch]);
  return <div>index</div>;
};

export default GoogleEmail;
