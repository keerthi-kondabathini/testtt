import {
  Box,
  Button,
  Grid,
  InputLabel,
  TextField,
  Typography
} from '@mui/material';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import PropTypes from 'prop-types';
import CommonModal from 'src/components/CommonModal.js';
import { requestApi } from 'src/mocks/request';

const ReserveProduct = ({
  open,
  handleModal,
  selectedItem,
  currentItem,
  setCurrentItem,
  handleClose
}) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ qty: 0 });
  const [inHandQty, setInHandQty] = useState(selectedItem?.stock?.in_hand || 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (
      name === 'qty' &&
      value >
        selectedItem?.stock?.in_hand - selectedItem?.stock?.outward_reserve
    ) {
      toast.warn('Not enough in hand quantity');
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Real-time In-Hand Quantity calculations
  const updatedInHandQty = useMemo(() => {
    if (formData?.qty) {
      return inHandQty - parseFloat(formData?.qty || 0);
    }
    return inHandQty;
  }, [formData?.qty]);

  const handleClickReserve = async () => {
    if (!formData?.qty) {
      toast.warn('Please enter quantity');
      return;
    }
    if (formData?.qty > selectedItem?.stock?.in_hand) {
      toast.warn('Not enough in hand quantity');
      return;
    }

    if (
      Number(formData?.qty) + Number(selectedItem?.reserved?.qty) >
      selectedItem?.qty
    ) {
      toast.warn('Reserve only required quantity');
      return;
    }

    const res = await requestApi.createData({
      endPoint: 'stock_reservation',
      data: {
        warehouse: currentItem?.warehouse?.id,
        product: selectedItem?.product?.id,
        quantity: formData?.qty,
        uom: selectedItem?.uom?.id
      }
    });

    const stockReservationId = res?.data?.id;
    if (!stockReservationId) {
      throw new Error('Failed to create stock reservation. No ID returned.');
    }

    // Handle material request update
    const updatedItems = currentItem?.items?.map((item) => {
      const existingProcessDocs = item?.reserved?.process_docs || [];

      if (item?.product?.id !== selectedItem?.product?.id) return item;

      return {
        ...item,
        reserved: {
          qty: Number(item?.reserved?.qty) + Number(formData?.qty),
          process_docs: [...existingProcessDocs, stockReservationId]
        }
      };
    });

    const data = { items: updatedItems };
    await requestApi.updateData({
      endPoint: 'material_request',
      id: currentItem?.id,
      data
    });
    setCurrentItem((prev) => ({ ...prev, ...data }));
    handleModal();
    if (handleClose) handleClose();
  };

  return (
    <CommonModal
      maxWidth="md"
      open={open}
      handleModal={handleModal}
      title={t(`Reserve Product - ${selectedItem?.product?.name}`)}
    >
      <Box padding={2}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <InputLabel>{t('Required Quantity')}</InputLabel>
            <TextField
              name="required_quantity"
              value={selectedItem?.qty}
              disabled
              fullWidth
              size="small"
              InputProps={{
                endAdornment: <Typography>{selectedItem?.uom?.name}</Typography>
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <InputLabel>{t('Reserved Quantity')}</InputLabel>
            <TextField
              name="reserved_quantity"
              value={selectedItem?.reserved?.qty || 0}
              disabled
              fullWidth
              size="small"
              InputProps={{
                endAdornment: <Typography>{selectedItem?.uom?.name}</Typography>
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <InputLabel
              sx={{
                color:
                  formData?.qty >= selectedItem?.stock?.in_hand ? 'red' : ''
              }}
            >
              {t('In Hand Quantity')}
            </InputLabel>
            <TextField
              name="in_hand_quantity"
              value={updatedInHandQty}
              disabled
              fullWidth
              size="small"
              InputProps={{
                endAdornment: <Typography>{selectedItem?.uom?.name}</Typography>
              }}
            />
          </Grid>
          <Grid item xs={12} md={8}>
            <InputLabel>{t('Quantity')}</InputLabel>
            <TextField
              name="qty"
              placeholder="Enter Quantity to be reserved"
              value={formData?.qty}
              onChange={handleChange}
              fullWidth
              size="small"
              InputProps={{
                endAdornment: <Typography>{selectedItem?.uom?.name}</Typography>
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} alignItems={'end'}>
            <InputLabel sx={{ mb: 2.25 }}></InputLabel>
            <Button
              variant="contained"
              fullWidth
              disabled={
                !formData?.qty ||
                !selectedItem?.stock?.in_hand ||
                formData?.qty > selectedItem?.stock?.in_hand ||
                formData?.qty >
                  selectedItem?.stock?.in_hand -
                    selectedItem?.stock?.outward_reserve
              }
              onClick={handleClickReserve}
            >
              Reserve
            </Button>
          </Grid>
        </Grid>
      </Box>
    </CommonModal>
  );
};

ReserveProduct.propTypes = {
  open: PropTypes.bool,
  handleModal: PropTypes.func,
  selectedItem: PropTypes.object,
  currentItem: PropTypes.object,
  setCurrentItem: PropTypes.func,
  handleClose: PropTypes.func
};

export default ReserveProduct;
