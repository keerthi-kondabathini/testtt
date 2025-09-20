import React, { useEffect } from 'react';

import {
  Button,
  CircularProgress,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Typography,
  Box
} from '@mui/material';

import { useDispatch, useSelector } from 'react-redux';
import { seletedcraetedEnitiyID } from 'src/slices/dynamicSlice';
import { selectLoggedUserData } from 'src/slices/authSlice';
import { requestApi } from 'src/mocks/request';

const FinalPage = ({ handleBack, activeStep, handleNext, steps }) => {
  const craetedEnitiyId = useSelector(seletedcraetedEnitiyID);
  const loginUserData = useSelector(selectLoggedUserData);
  // console.log('from final', loginUserData);

  const functionUpdateUser = async () => {
    const endPoint = 'user';
    const data = {
      workspace: craetedEnitiyId
    };
    const id = loginUserData.id;
    const response = await requestApi.updateData({ endPoint, data, id });
    // console.log('response', response);
  };

  useEffect(() => {
    if (craetedEnitiyId) {
      functionUpdateUser();
    }
  }, [craetedEnitiyId]);
  return (
    <>
      {craetedEnitiyId}
      <Button
        variant="contained"
        disabled={activeStep === 0}
        onClick={handleBack}
        sx={{ mr: 1 }}
        color="secondary"
      >
        Back
      </Button>
      <Button type="submit" variant="contained">
        {activeStep === 2 ? 'Submit' : 'Next'}
      </Button>
    </>
  );
};

export default FinalPage;
