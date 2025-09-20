import { LoadingButton } from '@mui/lab';
import {
  Box,
  Button,
  DialogActions,
  Grid,
  InputLabel,
  TextField,
  Typography
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import CommonModal from 'src/components/CommonModal.js';
import { requestApi } from 'src/mocks/request';

const RequestProduction = ({
  open,
  handleModal,
  selectedItem,
  currentItem,
  setCurrentItem,
  handleClose
}) => {
  const { t } = useTranslation();

  const handleCreateProductionPlan = async () => {
    const res = await requestApi.createData({
      endPoint: 'production_plan',
      data: {
        product: selectedItem?.product?.id,
        uom: selectedItem?.uom?.id,
        quantity: selectedItem?.qty,
        source_warehouse: currentItem?.warehouse?.id,
        target_warehouse: currentItem?.warehouse?.id,
        based_on: 'material_request',
        material_request: currentItem?.id
      }
    });

    const productionPlanId = res?.data?.id;
    if (!productionPlanId) {
      throw new Error('Failed to create production plan. No ID returned.');
    }

    // Handle material request update
    const updatedItems = currentItem?.items?.map((item) => {
      if (item?.product?.is_purchased) return item;
      const existingProcessDocs =
        item?.production_processed?.process_docs || [];
      return {
        ...item,
        production_processed: {
          qty: item?.production_processed?.qty + selectedItem?.qty,
          process_docs: [...existingProcessDocs, productionPlanId]
        }
      };
    });

    const productionProcessedQty = res?.data?.quantity;
    const currentProcessedQty = currentItem?.items?.reduce(
      (acc, item) => acc + (item?.production_processed?.qty || 0),
      0
    );
    const totalProcessedQty = productionProcessedQty + currentProcessedQty;
    const totalQty = currentItem?.items
      ?.filter((item) => item?.product?.is_manufactured === true)
      ?.reduce((acc, item) => acc + (item?.qty || 0), 0);

    const data = {
      ...(totalProcessedQty >= totalQty && {
        production_processed: true
      }),
      items: updatedItems
    };
    await requestApi.updateData({
      endPoint: 'material_request',
      id: currentItem?.id,
      data
    });

    setCurrentItem((prev) => ({ ...prev, ...data }));
    handleModal();
    handleClose();
  };

  return (
    <CommonModal
      maxWidth="sm"
      open={open}
      handleModal={handleModal}
      title={t(`Request Production - ${selectedItem?.product?.name}`)}
    >
      <Box>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <InputLabel>{t('Product')}</InputLabel>
            <TextField
              value={selectedItem?.product?.name}
              disabled
              fullWidth
              size="small"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <InputLabel>{t('Qty to Manufacture')}</InputLabel>
            <TextField
              value={selectedItem?.qty || 0}
              disabled
              fullWidth
              size="small"
              InputProps={{
                endAdornment: <Typography>{selectedItem?.uom?.name}</Typography>
              }}
            />
          </Grid>
        </Grid>
        <DialogActions sx={{ justifyContent: 'center', mt: 2 }}>
          <LoadingButton
            size="small"
            variant="contained"
            color="primary"
            onClick={handleCreateProductionPlan}
          >
            {t('Confirm')}
          </LoadingButton>
          <Button
            size="small"
            variant="outlined"
            color="primary"
            onClick={handleModal}
          >
            {t('Cancel')}
          </Button>
        </DialogActions>
      </Box>
    </CommonModal>
  );
};

RequestProduction.propTypes = {
  open: PropTypes.bool,
  handleModal: PropTypes.func,
  selectedItem: PropTypes.object,
  currentItem: PropTypes.object,
  setCurrentItem: PropTypes.func,
  handleClose: PropTypes.func
};

export default RequestProduction;
