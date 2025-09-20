import {
  Box,
  Button,
  Card,
  CircularProgress,
  Grid,
  IconButton,
  Link,
  Stack,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
  useTheme
} from '@mui/material';
import { useFormikContext } from 'formik';
import { Fragment, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import {
  TableHeadWrapper,
  TableRowDivider,
  TableWrapper
} from 'src/components/Styled';
import { useProductionPlan } from './useProductionPlan';
import { VisibilityRounded } from '@mui/icons-material';
import GenerateWorkOrder from './GenerateWorkOrder';
import WorkOrders from './WorkOrders';

const extractUnAvailableInHouseMaterials = (items) => {
  let unavailableItems = [];

  items?.forEach((item) => {
    // Check the main item's availability
    if (!item?.isAvailable) {
      unavailableItems.push(item);
    }

    // Check the BOM items if available
    if (item?.itemBom && item?.itemBom?.length > 0) {
      unavailableItems = unavailableItems.concat(
        extractUnAvailableInHouseMaterials(item?.itemBom)
      );
    }
  });

  return unavailableItems?.filter(({ item }) => item?.is_manufactured);
};

const ProductionSchedulingTab = ({ currentItem }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { values } = useFormikContext();
  const { materialTableData, loading } = useProductionPlan();
  const [open, setOpen] = useState(false);
  const [openWorkOrders, setOpenWorkOrders] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleModal = (item) => {
    setSelectedItem(item);
    setOpen((prev) => !prev);
  };

  const handleWorkOrders = (item) => {
    setSelectedItem(item);
    setOpenWorkOrders((prev) => !prev);
  };

  const unAvailableInHouseMaterials = useMemo(
    () => extractUnAvailableInHouseMaterials(materialTableData),
    [materialTableData]
  );

  const tableHeaders = [
    t('Product'),
    t('Required'),
    t('Produced'),
    t('Scheduled'),
    t('Unscheduled'),
    t('Actions')
  ];

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <Box
            px={3}
            py={2}
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Box>
              <Typography
                gutterBottom
                sx={{
                  fontSize: `${theme.typography.pxToRem(16)}`
                }}
                variant="h4"
              >
                {t('Work Order Schedule')}
              </Typography>
            </Box>
          </Box>
          <Box px={3} pb={3}>
            {loading ? (
              <Stack
                sx={{ p: 6, justifyContent: 'center', alignItems: 'center' }}
              >
                <CircularProgress />
              </Stack>
            ) : (
              <TableContainer>
                <TableWrapper>
                  <TableHeadWrapper>
                    <TableRow>
                      {tableHeaders.map((header, index) => (
                        <TableCell key={index}>{header}</TableCell>
                      ))}
                    </TableRow>
                  </TableHeadWrapper>
                  <TableBody>
                    {!unAvailableInHouseMaterials ||
                    unAvailableInHouseMaterials?.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={tableHeaders.length}>
                          <div>No Data</div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      unAvailableInHouseMaterials?.map((item, index) => (
                        <Fragment key={`${item?.id}_${index}`}>
                          <TableRow hover>
                            <TableCell>
                              <Box>
                                <Link
                                  href={`/product/view/${item?.id}`}
                                  variant="h5"
                                  noWrap
                                >
                                  {item?.item?.name}
                                </Link>
                                <Typography
                                  variant="subtitle1"
                                  fontSize={12}
                                  noWrap
                                >
                                  {item?.item?.product_code}
                                </Typography>
                              </Box>
                            </TableCell>
                            <TableCell>
                              <div>
                                <Typography
                                  variant="subtitle1"
                                  fontSize={12}
                                  noWrap
                                >
                                  {item?.requiredQty}
                                </Typography>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <Typography
                                  variant="subtitle1"
                                  fontSize={12}
                                  noWrap
                                >
                                  {item?.material_request?.reserved?.qty || 0}
                                </Typography>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <Typography
                                  variant="subtitle1"
                                  fontSize={12}
                                  noWrap
                                >
                                  {item?.material_request?.production_processed
                                    ?.qty || 0}
                                </Typography>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <Typography
                                  variant="subtitle1"
                                  fontSize={12}
                                  noWrap
                                >
                                  {item?.requiredQty -
                                    item?.material_request?.production_processed
                                      ?.qty -
                                    item?.material_request?.reserved?.qty || 0}
                                </Typography>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <Button
                                  size="small"
                                  variant="outlined"
                                  onClick={() => handleModal(item)}
                                >
                                  Generate Work Order
                                </Button>
                                <IconButton
                                  sx={{ ml: 1 }}
                                  color="primary"
                                  size="small"
                                  onClick={() => handleWorkOrders(item)}
                                >
                                  <VisibilityRounded />
                                </IconButton>
                              </div>
                            </TableCell>
                          </TableRow>
                          <TableRowDivider />
                        </Fragment>
                      ))
                    )}
                  </TableBody>
                </TableWrapper>
              </TableContainer>
            )}
          </Box>
        </Card>
      </Grid>

      {open && (
        <GenerateWorkOrder
          open={open}
          setOpen={setOpen}
          handleModal={handleModal}
          selectedItem={selectedItem}
          currentItem={values}
        />
      )}

      {openWorkOrders && (
        <WorkOrders
          open={openWorkOrders}
          handleClose={handleWorkOrders}
          selectedItem={selectedItem}
          currentItem={currentItem}
        />
      )}
    </Grid>
  );
};

ProductionSchedulingTab.propTypes = {
  currentItem: PropTypes.object
};

export default ProductionSchedulingTab;
