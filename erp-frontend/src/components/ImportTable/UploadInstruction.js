import {
  Step,
  StepContent,
  StepLabel,
  Stepper,
  Typography,
  useMediaQuery,
  useTheme
} from '@mui/material';

const steps = [
  {
    label: 'Upload file',
    description: `Upload a CSV file with the data you want to import. The file must
                contain a header row that specifies the field names. Make sure the file aligns with the table`
  },
  {
    label: 'Validate fields',
    description: `Click 'Validate' to check for validation errors in the table. You can also choose which
                field to import for some columns.`
  },
  {
    label: 'Import data',
    description: `Once validated, click 'Import' to add the data into the site.`
  }
];

const UploadInstruction = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  return (
    <Stepper
      orientation={isSmallScreen ? 'vertical' : 'horizontal'}
      sx={{ borderRadius: '8px', p: 4 }}
    >
      {steps.map((step) => (
        <Step key={step.label} active={true}>
          <StepLabel>{step.label}</StepLabel>
          <StepContent>
            <Typography variant="subtitle2" fontSize={12}>
              {step.description}
            </Typography>
          </StepContent>
        </Step>
      ))}
    </Stepper>
  );
};
export default UploadInstruction;
