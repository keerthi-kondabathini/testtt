import {
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  Modal,
  Stack,
  Typography,
  useTheme
} from '@mui/material';
import { FieldArray } from 'formik';
import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

const AddPropModal = ({
  handleOpenModal,
  openModal,
  title,
  propsOptions,
  setFieldValue,
  propPath,
  itemPath,
  handleBlur
}) => {
  const theme = useTheme();

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%', // Set width to 90% of the viewport width
    maxWidth: 600, // Example: set max width to 400px or any other value you prefer
    bgcolor: 'background.paper',
    border: 'none',
    padding: theme.spacing(3),
    // py: 6,
    p: 2,
    borderRadius: 2
  };

  return (
    <>
      <Modal
        disableAutoFocus
        open={openModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modalStyle}>
          <Stack spacing={3}>
            <Typography variant={'h4'}>Add Props for {title}</Typography>
            <FieldArray name={`${propPath}.props`}>
              {({ push, remove }) => (
                <>
                  {propsArray.map((prop, propIndex) => {
                    const propOptions =
                      propsOptions.find((p) => p.name === prop.name)?.options ||
                      [];
                    return (
                      <Grid item xs={12} key={propIndex}>
                        <Grid container spacing={2} alignItems={'center'}>
                          <Grid item xs={12} md={2}>
                            <SelectBoxFieldWithLabel
                              label="Select Prop"
                              value={prop?.name || ''}
                              options={propsOptions
                                .filter(
                                  (propOption) =>
                                    !isOptionSelected(propOption, propIndex)
                                )
                                .map((filteredPropOption) => ({
                                  label: filteredPropOption.name,
                                  value: filteredPropOption.name
                                }))}
                              onChange={(e) => {
                                setFieldValue(
                                  `${propPath}.props[${propIndex}].name`,
                                  e.target.value
                                );
                              }}
                              onBlur={handleBlur}
                              name={`propName_${propIndex}`}
                            />
                          </Grid>
                          <Grid item xs={12} md={1}>
                            <IconButton
                              color="secondary"
                              onClick={() => remove(propIndex)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Grid>
                        </Grid>
                      </Grid>
                    );
                  })}
                  <Grid item xs={12}>
                    <Stack direction={'row'} spacing={2} alignItems={'center'}>
                      <Button
                        variant="outlined"
                        color="primary"
                        disabled={
                          itemPath?.props?.length === propsOptions.length
                        }
                        startIcon={<AddIcon />}
                        onClick={() => push({ name: '' })}
                      >
                        Add Prop
                      </Button>
                      <Button
                        //   disabled={isDeleting}
                        sx={{ minWidth: 100 }}
                        variant="contained"
                        color="error"
                        onClick={handleOpenModal}
                      >
                        Cancel
                      </Button>
                    </Stack>
                  </Grid>
                </>
              )}
            </FieldArray>
          </Stack>
        </Box>
      </Modal>
    </>
  );
};

export default AddPropModal;
