import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  Paper,
  Stack,
  Typography,
  useTheme
} from '@mui/material';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import { Formik } from 'formik';
import { useState } from 'react';
import VariableTable from './VariableTable';
import CustomPopover from 'src/components/CustomPopover';
import AddIcon from '@mui/icons-material/Add';
import TimeFrameField from './TimeFrameField';
import { useDispatch } from 'react-redux';
import {
  createDocNumConfig,
  getAllDocNumConfig,
  updateDocNumConfig
} from 'src/slices/docNumConfigSlice';
import SeparatorSelector from './SeparatorSelector';
import {
  padWithLeadingZeros,
  replaceDatePlaceholders
} from 'src/utils/docNumConfigUtils';

// Function to calculate the length of the document number string
const calculateDocNumberLength = (values) => {
  // Concatenate all parts of the document number
  const { prefix = '', timeframe_prefix = '', seq_starts = '' } = values;
  const docNumberString = `${prefix}${replaceDatePlaceholders(
    timeframe_prefix
  )}${seq_starts}`;

  // Return the length of the concatenated string
  return docNumberString.length;
};

const DocNumConfigForm = ({ handleModal, docNumConfig }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { prefix, timeframe_prefix, seq_starts, seq_length, entity } =
    docNumConfig;
  const [showVariables, setShowVariables] = useState(false);
  const [infoPopover, setInfoPopover] = useState(null);
  const handleInfoPopoper = (event) => {
    setInfoPopover((prevState) => (prevState ? null : event.currentTarget));
  };
  const handleFormSubmit = async (values) => {
    const data = {
      ...values
    };
    if (!data.seq_starts) delete data.seq_starts;
    if (!data.seq_starts) {
      delete data.seq_starts;
    } else {
      data.seq_length = data.seq_starts.length;
      data.seq_starts = parseInt(data.seq_starts, 10);
    }

    if (docNumConfig.isDefault) {
      let payload = {
        endPoint: 'document_number_cofig',
        data
      };
      await dispatch(createDocNumConfig(payload));
      dispatch(
        getAllDocNumConfig({
          endPoint: 'document_number_cofig',
          query: { isDefault: true }
        })
      );
    } else {
      let payload = {
        endPoint: 'document_number_cofig',
        id: docNumConfig.id,
        data,
        localUpdate: { ...docNumConfig, ...data }
      };
      payload.localUpdate = { ...docNumConfig, ...data };
      await dispatch(updateDocNumConfig(payload));
    }
    handleModal();
  };

  return (
    <>
      <Formik
        initialValues={{
          entity,
          prefix: prefix || '',
          timeframe_prefix: timeframe_prefix || '',
          seq_starts: padWithLeadingZeros(seq_starts || '', seq_length || 0)
        }}
        onSubmit={handleFormSubmit}
      >
        {({ values, handleChange, handleSubmit, isSubmitting }) => (
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Stack direction={'row'}>
                  <CustomTextField
                    name="prefix"
                    label={'Document Prefix'}
                    value={values.prefix}
                    onChange={handleChange}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderTopRightRadius: 0,
                        borderBottomRightRadius: 0
                      }
                    }}
                  />
                  <SeparatorSelector
                    name={'prefix'}
                    prefixValue={values.prefix}
                  />
                </Stack>
              </Grid>
              <Grid item xs={12}>
                <Grid container spacing={1}>
                  <Grid item md={8} xs={12}>
                    <TimeFrameField />
                  </Grid>
                  <Grid item md={4} xs={12}>
                    <CustomTextField
                      name="seq_starts"
                      label={'Start Number'}
                      value={values.seq_starts}
                      onChange={handleChange}
                    />
                  </Grid>
                </Grid>
              </Grid>
              {(values.prefix ||
                values.timeframe_prefix ||
                values.seq_starts) && (
                <Grid item xs={12}>
                  <Stack spacing={1}>
                    <Stack direction={'row'} spacing={1} alignItems={'center'}>
                      <Typography variant="subtitle1">
                        Document Number Preview
                      </Typography>
                      <InfoOutlinedIcon
                        sx={{ cursor: 'pointer' }}
                        fontSize="10px"
                        color="primary"
                        onClick={handleInfoPopoper}
                      />
                    </Stack>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}
                    >
                      <Typography variant="body1">{`${
                        values.prefix
                      }${replaceDatePlaceholders(values.timeframe_prefix)}${
                        values.seq_starts
                      }`}</Typography>
                      {calculateDocNumberLength(values) > 16 && (
                        <Typography color={'error'} variant="body1">
                          Document Number cannot be more than 16 characters
                        </Typography>
                      )}
                    </Paper>
                  </Stack>
                </Grid>
              )}
              <Grid item xs={12}>
                <Stack spacing={1}>
                  <Typography variant="subtitle1">How this work ? </Typography>
                  <Stack
                    border={1}
                    borderColor={theme.palette.divider}
                    p={1}
                    borderRadius={0.5}
                  >
                    <Typography variant="body2">
                      Brand, Document Prefix + Timeframe Prefix +Start Number =
                      Document Number Format
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>
              <Grid item xs={12}>
                <Stack
                  spacing={1}
                  direction={'row'}
                  justifyContent={'space-between'}
                >
                  <Typography variant="subtitle1">
                    Want to personalize your document numbers? Use variables!
                  </Typography>
                  <Button
                    variant="text"
                    size="small"
                    onClick={() => setShowVariables(!showVariables)}
                  >
                    {showVariables ? 'Hide variables' : 'Show variables'}
                  </Button>
                </Stack>
              </Grid>
              {showVariables && (
                <Grid item xs={12}>
                  <VariableTable />
                </Grid>
              )}
            </Grid>
            <Grid
              item
              xs={12}
              display={'flex'}
              justifyContent={'center'}
              mt={3}
            >
              <Button
                startIcon={
                  isSubmitting ? (
                    <CircularProgress size="1rem" />
                  ) : (
                    <AddIcon fontSize="small" />
                  )
                }
                disabled={isSubmitting}
                type="submit"
                variant="contained"
              >
                Save
              </Button>
            </Grid>
          </form>
        )}
      </Formik>
      <CustomPopover
        anchorEl={infoPopover}
        open={Boolean(infoPopover)}
        onClose={handleInfoPopoper}
      >
        <Box p={1} maxWidth={250}>
          <Typography variant="body1">
            Document Number cannot be more than 16 characters
          </Typography>
        </Box>
      </CustomPopover>
    </>
  );
};

export default DocNumConfigForm;
