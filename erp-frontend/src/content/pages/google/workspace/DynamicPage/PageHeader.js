import { Button, Dialog, Grid, Typography } from '@mui/material';
import AddTwoToneIcon from '@mui/icons-material/AddTwoTone';
import FormComponent from './DynamicForm';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectData } from 'src/slices/dynamicSlice';

const Pageheader = ({
  title,
  endPoint,
  handleBack,
  activeStep,
  handleNext,
  steps
}) => {
  const [showDialog, setShowDialog] = useState(false);
  const data = useSelector(selectData);
  // console.log('from data', data);
  const handleDialog = () => {
    setShowDialog(!showDialog);
  };
  return (
    <>
      <FormComponent
        title={title}
        handleDialog={handleDialog}
        endPoint={endPoint}
        handleBack={handleBack}
        activeStep={activeStep}
        handleNext={handleNext}
        steps={steps}
      />
    </>
  );
};
export default Pageheader;
