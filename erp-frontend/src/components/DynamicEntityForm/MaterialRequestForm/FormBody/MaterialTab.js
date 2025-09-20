import {
  CheckCircleOutline,
  EngineeringRounded,
  EventAvailableOutlined,
  PendingActionsOutlined,
  PrecisionManufacturingRounded,
  ReceiptLongRounded,
  StoreRounded
} from '@mui/icons-material';
import { LoadingButton } from '@mui/lab';
import {
  Box,
  Card,
  Link,
  Stack,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Tooltip,
  Typography
} from '@mui/material';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import PropTypes from 'prop-types';
import {
  LabelError,
  LabelSuccess,
  LabelWarning,
  TableHeadWrapper,
  TableRowDivider,
  TableWrapper
} from 'src/components/Styled';
import { requestApi } from 'src/mocks/request';
import ActionTableCell from './ActionTableCell';
import GeneratePurchaseRequest from './GeneratePurchaseRequest';

const fetchStock = async (product, warehouse) => {
  try {
    const payload = { endPoint: 'stock', query: { product, warehouse } };
    const response = await requestApi.getData(payload);
    if (response.data) {
      return response?.data?.data[0];
    }
    throw new Error('STOCK: No data found');
  } catch (error) {
    console.log(error.message);
    return null;
  }
};

const MaterialTab = ({ currentItem, setCurrentItem }) => {
  const { t } = useTranslation();
  const [tableData, setTableData] = useState();
  const [openGeneratePR, setOpenGeneratePR] = useState(false);
  const [RPLoading, setRPLoading] = useState(false);

  const purchasedItems = useMemo(
    () => tableData?.filter((item) => item?.product?.is_purchased),
    [tableData]
  );

  const manufacturedItems = useMemo(
    () => tableData?.filter((item) => item?.product?.is_manufactured),
    [tableData]
  );

  const handleGeneratePRModal = () => {
    setOpenGeneratePR((prev) => !prev);
  };

  const handleRequestProduction = async () => {
    if (manufacturedItems.length === 0) {
      toast.warning('No manufactured items found');
      return;
    }

    setRPLoading(true);
    try {
      await requestApi.createBulkData({
        endPoint: 'production_plan',
        data: {
          data: manufacturedItems?.map((item) => ({
            product: item?.product?.id,
            uom: item?.uom?.id,
            quantity: item?.qty,
            source_warehouse: currentItem?.warehouse?.id,
            target_warehouse: currentItem?.warehouse?.id,
            based_on: 'material_request',
            material_request: currentItem?.id
          }))
        }
      });

      const productionPlansRes = await requestApi.getData({
        endPoint: 'production_plan',
        query: { material_request: currentItem?.id }
      });

      // Handle material request update
      const updatedItems = currentItem?.items?.map((item) => {
        if (item?.product?.is_purchased) return item;
        const matchedItem = manufacturedItems?.find(
          ({ product }) => product?.id === item?.product?.id
        );
        const existingProcessDocs =
          item?.production_processed?.process_docs || [];
        const productionPlan = productionPlansRes?.data?.data?.find(
          (plan) => plan?.product === item?.product?.id
        );
        return {
          ...item,
          production_processed: {
            qty: item?.production_processed?.qty + matchedItem?.qty,
            process_docs: [...existingProcessDocs, productionPlan?.id]
          }
        };
      });

      const productionProcessedQty = productionPlansRes?.data?.data?.reduce(
        (acc, item) => acc + (item?.quantity || 0),
        0
      );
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
    } catch (error) {
      console.log(error);
    } finally {
      setRPLoading(false);
    }
  };

  const fetchStockData = async () => {
    if (currentItem?.status === 'draft' && currentItem?.items) {
      const updatedItems = await Promise.all(
        currentItem?.items?.map(async (item) => {
          if (!item?.stock) {
            const stock = await fetchStock(
              item?.product?.id,
              currentItem?.warehouse?.id
            );
            return { ...item, stock: stock || {} };
          }
          return item;
        })
      );
      setTableData(updatedItems);
    } else {
      setTableData(currentItem?.items);
    }
  };

  useEffect(() => {
    if (currentItem?.items) {
      fetchStockData();
    }
  }, [currentItem.items]);

  const tableHeaders = [t('Item'), t('Required'), t('Available'), t('Status')];

  const renderStatus = (row) => {
    return (
      <Stack direction="row" gap={0.5}>
        {row?.reserved && (
          <Tooltip title="Reserved">
            <LabelSuccess
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: 'fit-content',
                padding: 0.8,
                paddingY: 1.5,
                borderRadius: '6px',
                opacity: 0.9
              }}
            >
              <CheckCircleOutline sx={{ fontSize: 16, mr: 0.3 }} />
              <Typography sx={{ fontSize: 14 }}>
                {row?.reserved?.qty}
              </Typography>
            </LabelSuccess>
          </Tooltip>
        )}
        {(row?.purchase_processed || row?.production_processed) && (
          <Tooltip title="Processing">
            <LabelWarning
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: 'fit-content',
                padding: 0.8,
                paddingY: 1.5,
                borderRadius: '6px',
                opacity: 0.9
              }}
            >
              <EventAvailableOutlined sx={{ fontSize: 16, mr: 0.3 }} />
              <Typography sx={{ fontSize: 14 }}>
                {row?.purchase_processed?.qty || row?.production_processed?.qty}
              </Typography>
            </LabelWarning>
          </Tooltip>
        )}
        {row && row?.reserved && (
          <Tooltip title="Not Processed">
            <LabelError
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: 'fit-content',
                padding: 0.8,
                paddingY: 1.5,
                borderRadius: '6px',
                opacity: 0.8
              }}
            >
              <PendingActionsOutlined sx={{ fontSize: 16, mr: 0.3 }} />
              <Typography sx={{ fontSize: 14 }}>
                {row?.qty -
                  (row?.purchase_processed?.qty ||
                    row?.production_processed?.qty)}
              </Typography>
            </LabelError>
          </Tooltip>
        )}
      </Stack>
    );
  };

  return (
    <>
      <Card>
        <Box
          px={3}
          py={2}
          display="flex"
          alignItems="center"
          justifyContent="flex-end"
        >
          <Stack direction="row" spacing={1} justifyContent="flex-end">
            <LoadingButton
              variant="contained"
              size="small"
              startIcon={<ReceiptLongRounded />}
              onClick={handleGeneratePRModal}
              disabled={
                purchasedItems?.length === 0 || currentItem?.purchase_processed
              }
            >
              Generate PR
            </LoadingButton>
            <LoadingButton
              loading={RPLoading}
              variant="contained"
              size="small"
              startIcon={<EngineeringRounded />}
              onClick={handleRequestProduction}
              disabled={
                manufacturedItems?.length === 0 ||
                currentItem?.production_processed
              }
            >
              Request Production
            </LoadingButton>
          </Stack>
        </Box>
        <Box px={3} pb={3}>
          <TableContainer>
            <TableWrapper>
              <TableHeadWrapper>
                <TableRow>
                  <TableCell />
                  {tableHeaders.map((header, index) => (
                    <TableCell key={`${header}_${index}`}>{header}</TableCell>
                  ))}
                  <TableCell />
                </TableRow>
              </TableHeadWrapper>
              <TableBody>
                {!tableData || tableData?.length === 0 ? (
                  <>No Data</>
                ) : (
                  tableData?.map((item, index) => (
                    <Fragment key={`${item?.id}_${index}`}>
                      <TableRow hover>
                        {/* <TableCell padding="checkbox">
                        <div>
                          <Checkbox
                            size="small"
                            checked={selectedRows?.some(
                              ({ product }) => product?.id === item?.product?.id
                            )}
                            onChange={() => handleSelectRows(item)}
                          />
                        </div>
                      </TableCell> */}
                        <TableCell width={36}>
                          <div>
                            {item?.product?.is_purchased && (
                              <StoreRounded fontSize="small" />
                            )}
                            {item?.product?.is_manufactured && (
                              <PrecisionManufacturingRounded fontSize="small" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Box>
                            <Link
                              href={`/product/view/${item?.product?.id}`}
                              variant="h5"
                              noWrap
                            >
                              {item?.product?.name}
                            </Link>
                            <Typography
                              variant="subtitle1"
                              fontSize={12}
                              noWrap
                            >
                              {item?.product?.product_code}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <div>
                            <Typography variant="h5" noWrap>
                              {item?.qty} {item?.uom?.name}
                            </Typography>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <Typography variant="h5" noWrap>
                              {item?.stock?.in_hand -
                                item?.stock?.outward_reserve || '_'}
                            </Typography>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>{renderStatus(item)}</div>
                        </TableCell>
                        <ActionTableCell
                          row={item}
                          currentItem={currentItem}
                          setCurrentItem={setCurrentItem}
                        />
                      </TableRow>
                      <TableRowDivider />
                    </Fragment>
                  ))
                )}
              </TableBody>
            </TableWrapper>
          </TableContainer>
        </Box>
      </Card>
      {openGeneratePR && (
        <GeneratePurchaseRequest
          open={openGeneratePR}
          handleModal={handleGeneratePRModal}
          currentItem={currentItem}
          setCurrentItem={setCurrentItem}
          purchasedItems={purchasedItems}
        />
      )}
    </>
  );
};

MaterialTab.propTypes = {
  currentItem: PropTypes.object,
  setCurrentItem: PropTypes.func
};

export default MaterialTab;
