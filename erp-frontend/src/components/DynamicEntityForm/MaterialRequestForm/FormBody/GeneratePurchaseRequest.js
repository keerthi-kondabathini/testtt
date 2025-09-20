import {
  Box,
  Button,
  DialogActions,
  FormControl,
  FormControlLabel,
  Grid,
  InputAdornment,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
  useTheme
} from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import PropTypes from 'prop-types';
import CommonModal from 'src/components/CommonModal.js';
import { requestApi } from 'src/mocks/request';

const GeneratePurchaseRequest = ({
  open,
  handleModal,
  currentItem,
  setCurrentItem,
  purchasedItems,
  handleClose
}) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const [PRItems, setPRItems] = useState([]);
  const [PRLoading, setPRLoading] = useState(false);
  const [qtyType, setQtyType] = useState('deficit_qty');

  const handleChange = (e) => {
    setQtyType(e.target.value);
  };

  useEffect(() => {
    if (qtyType === 'deficit_qty') {
      setPRItems(
        purchasedItems?.map((item) => ({
          ...item,
          qty: item?.qty - item?.stock?.in_hand - item?.stock?.outward_reserve
        }))
      );
    }

    if (qtyType === 'full_qty') {
      setPRItems(purchasedItems);
    }
  }, [qtyType]);

  const handleQtyChange = (idx, value) => {
    setQtyType(null);
    const updatedItems = [...PRItems];
    updatedItems[idx].qty = Number(value);
    setPRItems(updatedItems);
  };

  const handleCreatePR = async () => {
    if (!PRItems || PRItems.length === 0) {
      toast.warning('No purchased items found');
      return;
    }

    setPRLoading(true);
    try {
      const formattedItems = PRItems?.map((item) => ({
        product: item?.product?.id,
        qty: item?.qty,
        uom: item?.uom?.id
      }));
      const warehouseId = currentItem?.warehouse?.id;
      if (!warehouseId) {
        throw new Error('Warehouse ID is missing');
      }

      // Create purchase request
      const res = await requestApi.createData({
        endPoint: 'purchase_request',
        data: { warehouse: warehouseId, items: formattedItems }
      });
      const purchaseRequestId = res?.data?.id;
      if (!purchaseRequestId) {
        throw new Error('Failed to create purchase request. No ID returned.');
      }

      // Handle material request update
      const updatedItems = currentItem?.items?.map((item) => {
        if (item?.product?.is_manufactured) return item;
        const matchedItem = PRItems?.find(
          ({ product }) => product?.id === item?.product?.id
        );
        const existingProcessDocs =
          item?.purchase_processed?.process_docs || [];
        return {
          ...item,
          purchase_processed: {
            qty: item?.purchase_processed?.qty + matchedItem?.qty,
            process_docs: [...existingProcessDocs, purchaseRequestId]
          }
        };
      });

      const purchaseProcessedQty = res?.data?.items?.reduce(
        (acc, item) => acc + (item?.qty || 0),
        0
      );
      const currentPurchaseProcessedQty = currentItem?.items?.reduce(
        (acc, item) => acc + (item?.purchase_processed?.qty || 0),
        0
      );
      const totalPurchaseProcessedQty =
        purchaseProcessedQty + currentPurchaseProcessedQty;
      const totalQty = currentItem?.items
        ?.filter((item) => item?.product?.is_purchased === true)
        ?.reduce((acc, item) => acc + (item?.qty || 0), 0);

      const data = {
        ...(totalPurchaseProcessedQty >= totalQty && {
          purchase_processed: true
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
    } catch (error) {
      console.error('Error handling purchase request:', error);
      toast.error('Failed to process the purchase request.');
    } finally {
      setPRLoading(false);
    }
  };
  return (
    <>
      <CommonModal
        maxWidth="sm"
        open={open}
        handleModal={handleModal}
        title={t(`Generate Purchase Request`)}
      >
        <Grid container spacing={1}>
          <Grid
            item
            xs={12}
            sx={{ display: 'flex', justifyContent: 'flex-end' }}
          >
            <FormControl>
              <RadioGroup
                row
                name="qty-type"
                sx={{ paddingRight: 1.5 }}
                value={qtyType}
                onChange={handleChange}
              >
                <FormControlLabel
                  value="full_qty"
                  control={<Radio />}
                  label="Full Qty"
                  sx={{
                    '& .MuiTypography-root': { fontSize: 14 },
                    '& .MuiSvgIcon-root': {
                      fontSize: 20
                    }
                  }}
                />
                <FormControlLabel
                  value="deficit_qty"
                  control={<Radio />}
                  label="Deficit Qty"
                  sx={{
                    '& .MuiTypography-root': { fontSize: 14 },
                    '& .MuiSvgIcon-root': {
                      fontSize: 20
                    }
                  }}
                />
              </RadioGroup>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <Box
              sx={{
                background: theme.palette.background.default,
                borderRadius: '6px'
              }}
            >
              {PRItems?.map((item, idx) => (
                <Stack
                  key={`${item?.product?.id}`}
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{
                    padding: '.8rem 1.5rem',
                    borderBottom:
                      idx === purchasedItems?.length - 1 ? 'none' : 1,
                    borderColor: theme.palette.divider
                  }}
                >
                  <Box flex={1}>
                    <Typography variant="h5">{item?.product?.name}</Typography>
                    <Typography variant="subtitle1">
                      {item?.product?.is_purchased && 'purchased'}
                      {item?.product?.is_manufactured && 'in-house'}
                    </Typography>
                  </Box>
                  <TextField
                    value={item?.qty}
                    size="small"
                    sx={{
                      maxWidth: 200
                    }}
                    onChange={(e) => handleQtyChange(idx, e.target.value)}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment>{item?.uom?.name}</InputAdornment>
                      )
                    }}
                  />
                </Stack>
              ))}
            </Box>
          </Grid>
          <Grid item xs={12}>
            <DialogActions sx={{ justifyContent: 'center' }}>
              <LoadingButton
                size="small"
                variant="contained"
                color="primary"
                onClick={handleCreatePR}
                loading={PRLoading}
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
          </Grid>
        </Grid>
      </CommonModal>
    </>
  );
};

GeneratePurchaseRequest.propTypes = {
  open: PropTypes.bool,
  handleModal: PropTypes.func,
  currentItem: PropTypes.object,
  setCurrentItem: PropTypes.func,
  purchasedItems: PropTypes.array,
  handleClose: PropTypes.func
};

export default GeneratePurchaseRequest;
