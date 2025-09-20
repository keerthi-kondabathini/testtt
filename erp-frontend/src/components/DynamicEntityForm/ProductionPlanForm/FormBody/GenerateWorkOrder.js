import { LoadingButton } from '@mui/lab';
import {
  Box,
  Button,
  DialogActions,
  Divider,
  Grid,
  IconButton,
  InputLabel,
  Stack,
  TextField,
  Typography,
  useTheme
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useFormikContext } from 'formik';
import { Fragment, useState } from 'react';
import { useParams } from 'react-router';
import { CloseRounded } from '@mui/icons-material';
import { toast } from 'react-toastify';
import PropTypes from 'prop-types';
import CommonModal from 'src/components/CommonModal.js';
import { createBulkDataAsync, selectStatus } from 'src/slices/dynamicSlice';
import CustomDateField from 'src/components/CustomFields/CustomDateField';

const GenerateWorkOrder = ({
  open,
  setOpen,
  handleModal,
  selectedItem,
  currentItem
}) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { id: productPlanId } = useParams();
  const { t } = useTranslation();
  const { createData } = useSelector(selectStatus);
  const { values } = useFormikContext();

  const [formData, setFormData] = useState({
    no_of_wo: 1,
    quantity: 1
  });
  const [workOrders, setWorkOrders] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Ensure value is a positive natural number (integer)
    const positiveNaturalNumber = Math.max(0, Math.floor(value));
    setFormData((prev) => ({
      ...prev,
      [name]: positiveNaturalNumber
    }));
  };

  const handleAddWorkOrder = () => {
    const { no_of_wo, quantity } = formData;
    if (!no_of_wo || !quantity) return;

    const newWorkOrdersQuantity = no_of_wo * quantity;
    const totalWOQuantity = workOrders?.reduce(
      (acc, wo) => acc + wo?.quantity,
      0
    );

    // check if new work orders exceed max quantity
    if (totalWOQuantity + newWorkOrdersQuantity > maxWOQuantity) {
      toast.warn(
        `Total quantity exceeds the maximum limit of ${maxWOQuantity}`
      );
      return;
    }

    const workOrder = {
      product: selectedItem?.item?.id,
      uom: selectedItem?.uom,
      production_plan: productPlanId,
      material_request: currentItem?.material_request?.id,
      source_warehouse: currentItem?.source_warehouse?.id,
      target_warehouse: currentItem?.target_warehouse?.id,
      dead_line: values?.dead_line,
      quantity
    };
    setWorkOrders((prev) => [
      ...prev,
      ...Array.from({ length: no_of_wo }, () => workOrder)
    ]);
  };

  const handleRemoveWorkOrder = (index) => {
    setWorkOrders((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpdateDeadline = (index, newDeadline) => {
    setWorkOrders((prev) =>
      prev.map((workOrder, idx) =>
        idx === index ? { ...workOrder, dead_line: newDeadline } : workOrder
      )
    );
  };

  // todo: make the zero dynamic (produced)
  const maxWOQuantity = (selectedItem?.requiredQty || selectedItem?.qty) - 0;
  const totalWOQuantity = workOrders?.reduce(
    (acc, wo) => acc + wo?.quantity,
    0
  );
  const remainingQuantity = maxWOQuantity - totalWOQuantity;

  const handleGenerateWorkOrder = async () => {
    try {
      const data = workOrders.map((wo) => ({
        ...wo,
        uom: wo?.uom?.id
      }));
      await dispatch(
        createBulkDataAsync({ endPoint: 'work_order', data: { data } })
      );
      setOpen(false);
    } catch (error) {
      console.error('Failed to generate work order:', error);
    }
  };

  return (
    <>
      <CommonModal
        maxWidth="md"
        open={open}
        handleModal={handleModal}
        title={t(
          `Generate Work Orders - ${
            selectedItem?.item?.name || selectedItem?.product?.name
          }`
        )}
      >
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <InputLabel>{t('Required Quantity')}</InputLabel>
            <TextField
              name="required_quantity"
              value={maxWOQuantity}
              disabled
              fullWidth
              size="small"
              InputProps={{
                endAdornment: <Typography>{selectedItem?.uom?.name}</Typography>
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <InputLabel>{t('Remaining quantity to be scheduled')}</InputLabel>
            <TextField
              name="remaining_quantity"
              value={remainingQuantity}
              disabled
              fullWidth
              size="small"
              InputProps={{
                endAdornment: <Typography>{selectedItem?.uom?.name}</Typography>
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="body1" gutterBottom sx={{ fontSize: 13 }}>
              {t('Plan Work Orders')}
            </Typography>
            <Box
              sx={{
                background: theme.palette.background.default,
                borderRadius: theme.general.borderRadius
              }}
            >
              <Stack
                spacing={1}
                p={2}
                direction="row"
                justifyContent="space-between"
              >
                <Stack spacing={1} direction="row">
                  <TextField
                    name="no_of_wo"
                    label="# of wo"
                    type="number"
                    value={formData?.no_of_wo}
                    onChange={handleChange}
                    inputProps={{ min: 1 }}
                    inputMode="numeric"
                    fullWidth
                    size="small"
                    sx={{ width: '180px' }}
                  />
                  <TextField
                    name="quantity"
                    label="units per wo"
                    type="number"
                    value={formData?.quantity}
                    onChange={handleChange}
                    inputProps={{ min: 1 }}
                    inputMode="numeric"
                    fullWidth
                    size="small"
                    sx={{ width: '180px' }}
                    InputProps={{
                      endAdornment: (
                        <Typography>{selectedItem?.uom?.name}</Typography>
                      )
                    }}
                  />
                </Stack>
                <Button
                  size="small"
                  variant="outlined"
                  color="primary"
                  sx={{ alignSelf: 'flex-end' }}
                  onClick={handleAddWorkOrder}
                >
                  Generate
                </Button>
              </Stack>
              <Divider />
              <Stack spacing={1} sx={{ my: 1, p: 2 }}>
                {workOrders?.length > 0 ? (
                  workOrders?.map((workOrder, idx) => (
                    <Fragment key={`${1}_${idx}`}>
                      <Stack direction="row" justifyContent="space-between">
                        <Stack spacing={1} direction="row">
                          <IconButton
                            onClick={() => handleRemoveWorkOrder(idx)}
                          >
                            <CloseRounded />
                          </IconButton>
                          <Box>
                            <Typography variant="h6">Work Order</Typography>
                            <Typography variant="body1">
                              {workOrder?.quantity} {workOrder?.uom?.name}
                            </Typography>
                          </Box>
                        </Stack>
                        <Box sx={{ width: '120px' }}>
                          <CustomDateField
                            label="Dead line"
                            name="dead_line"
                            value={workOrder?.dead_line}
                            size="small"
                            onChange={(value) =>
                              handleUpdateDeadline(idx, value)
                            }
                          />
                        </Box>
                      </Stack>
                      {workOrders?.length - 1 !== idx && <Divider />}
                    </Fragment>
                  ))
                ) : (
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      minHeight: '200px'
                    }}
                  >
                    <Typography variant="h4" gutterBottom>
                      {t('No work orders')}
                    </Typography>
                    <Typography variant="body1">
                      {t('use the above fields to create your first one !')}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Box>
          </Grid>
        </Grid>
        <Box my={2}>
          <Typography variant="body1" gutterBottom>
            {t(
              'Your work orders are just a click away! Confirm to create them all.'
            )}
          </Typography>
        </Box>
        <DialogActions sx={{ justifyContent: 'center' }}>
          <LoadingButton
            size="small"
            variant="contained"
            color="primary"
            loading={createData}
            disabled={createData}
            onClick={handleGenerateWorkOrder}
          >
            {t('Confirm')}
          </LoadingButton>
          <Button
            size="small"
            variant="outlined"
            color="primary"
            onClick={() => setOpen(false)}
          >
            {t('Cancel')}
          </Button>
        </DialogActions>
      </CommonModal>
    </>
  );
};

GenerateWorkOrder.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  handleModal: PropTypes.func,
  selectedItem: PropTypes.object,
  currentItem: PropTypes.object
};

export default GenerateWorkOrder;
