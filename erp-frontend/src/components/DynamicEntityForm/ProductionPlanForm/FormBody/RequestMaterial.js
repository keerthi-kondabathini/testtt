import { LoadingButton } from '@mui/lab';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
  useTheme
} from '@mui/material';
import { useFormikContext } from 'formik';
import { Fragment, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router';
import PropTypes from 'prop-types';
import { createDataAsync, updateDataAsync } from 'src/slices/dynamicSlice';

const extractUnavailableItems = (items) => {
  let unavailableItems = [];

  items?.forEach((item) => {
    // Check the main item's availability
    if (!item?.isAvailable) {
      unavailableItems.push(item);
    }

    // Check the BOM items if available
    if (item?.itemBom && item?.itemBom?.length > 0) {
      unavailableItems = unavailableItems.concat(
        extractUnavailableItems(item?.itemBom)
      );
    }
  });

  return unavailableItems;
};

const MaterialItem = ({ item, quantityMultiplier, isLastItem }) => (
  <>
    <Stack direction="row" justifyContent="space-between">
      <Box>
        <Typography variant="h5" gutterBottom>
          {item?.item?.name}
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          {item?.item?.is_purchased && 'purchased'}
          {item?.item?.is_manufactured && 'in-house'}
        </Typography>
      </Box>
      <Typography variant="subtitle1" gutterBottom>
        {item?.qty * quantityMultiplier} {item?.uom?.name}
      </Typography>
    </Stack>
    {!isLastItem && <Divider />}
  </>
);

MaterialItem.propTypes = {
  item: PropTypes.object,
  quantityMultiplier: PropTypes.number,
  isLastItem: PropTypes.bool
};

const RequestMaterial = ({ open, handleModal, materials }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { id: planId } = useParams();
  const { values, setFieldValue } = useFormikContext();
  const [requestMaterialLoading, setRequestMaterialLoading] = useState(false);

  const unAvailableMaterials = useMemo(
    () => extractUnavailableItems(materials),
    [materials]
  );
  console.log('unavailableMaterials', unAvailableMaterials);

  const handleRequestMaterial = async () => {
    setRequestMaterialLoading(true);
    try {
      const data = {
        items: unAvailableMaterials?.map((material) => ({
          product: material?.item?.id,
          qty: material?.qty * values?.quantity,
          uom: material?.uom?.id
        })),
        warehouse: values?.source_warehouse?.id,
        production_plan: planId
      };
      const res = await dispatch(
        createDataAsync({ endPoint: 'material_request', data })
      );

      const materialRequestId = res?.payload?.id;

      if (!materialRequestId) {
        console.error('Invalid response from material request creation');
        return;
      }

      await dispatch(
        updateDataAsync({
          endPoint: 'production_plan',
          data: { material_request: materialRequestId },
          id: planId
        })
      );
      setFieldValue('material_request', materialRequestId);
      handleModal();
    } catch (err) {
      console.log(err);
    } finally {
      setRequestMaterialLoading(false);
    }
  };

  return (
    <Dialog fullWidth open={open} onClose={handleModal}>
      <Box sx={{ minHeight: 350 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <DialogTitle>
            <Typography variant="h4">Request Raw Materials</Typography>
          </DialogTitle>
        </Stack>
        <Fragment>
          <DialogContent>
            <Stack
              spacing={1}
              sx={{
                background: `${theme.colors.alpha.black[10]}`,
                borderRadius: theme.general.borderRadius,
                p: 2,
                mb: 2
              }}
            >
              {unAvailableMaterials?.map((item, index) => (
                <MaterialItem
                  key={index}
                  item={item}
                  // todo: rewrite the quantityMultiplier logic
                  /**
                   * quantityMultiplier = bom.quantity
                   * later on, change this quantityMultiplier as deficit
                   */
                  quantityMultiplier={values?.quantity}
                  isLastItem={index === materials?.length - 1}
                />
              ))}
            </Stack>
            <Typography variant="body1" gutterBottom sx={{ fontSize: 13 }}>
              Material Request for all the materials will be made, once approved
              all the material will be reserved for production.
            </Typography>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <LoadingButton
              size="small"
              variant="contained"
              onClick={handleRequestMaterial}
              loading={requestMaterialLoading}
            >
              Confirm & Request
            </LoadingButton>
            <Button size="small" onClick={handleModal} variant="outlined">
              Cancel
            </Button>
          </DialogActions>
        </Fragment>
      </Box>
    </Dialog>
  );
};

RequestMaterial.propTypes = {
  open: PropTypes.bool,
  handleModal: PropTypes.func,
  materials: PropTypes.array
};

export default RequestMaterial;
