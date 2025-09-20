import {
  CheckCircleOutline,
  EventAvailableOutlined,
  KeyboardArrowDownRounded,
  KeyboardArrowRightRounded,
  PendingActionsOutlined
} from '@mui/icons-material';
import {
  alpha,
  Box,
  Button,
  Card,
  CircularProgress,
  Collapse,
  darken,
  Grid,
  IconButton,
  Link,
  Stack,
  Typography,
  useTheme
} from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import { LabelError, LabelSuccess, LabelWarning } from 'src/components/Styled';
import { useProductionPlan } from './useProductionPlan';
import RequestMaterial from './RequestMaterial';

const MaterialPlanningTab = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { materialTableData, materialRequested, loading } = useProductionPlan();
  const [open, setOpen] = useState(false);
  const handleModal = () => setOpen((prev) => !prev);

  return (
    <>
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
                  {t('Material Planning')}
                </Typography>
              </Box>
              <Button
                size="small"
                variant="outlined"
                onClick={handleModal}
                disabled={materialRequested}
              >
                Request Materials
              </Button>
            </Box>
            <Box px={2} py={1} textTransform="uppercase" minWidth={700}>
              <Grid container alignItems="center">
                <Grid item xs={0.6}></Grid>
                <Grid item xs={3.4}>
                  <Typography variant="subtitle1">Product</Typography>
                </Grid>
                <Grid item xs={2}>
                  <Typography variant="subtitle1">Material Type</Typography>
                </Grid>
                <Grid item xs={2}>
                  <Typography variant="subtitle1">Required</Typography>
                </Grid>
                <Grid item xs={2}>
                  <Typography variant="subtitle1">
                    {materialRequested ? 'Reserved' : 'In-Hand'}
                  </Typography>
                </Grid>
                <Grid item xs={2}>
                  <Typography variant="subtitle1">
                    {materialRequested ? 'Fulfilled By' : 'Status'}
                  </Typography>
                </Grid>
              </Grid>
            </Box>

            {loading ? (
              <Stack
                padding={6}
                sx={{ justifyContent: 'center', alignItems: 'center' }}
              >
                <CircularProgress />
              </Stack>
            ) : (
              <Stack direction="column">
                {!materialTableData || materialTableData?.length === 0 ? (
                  <Stack
                    padding={6}
                    sx={{ justifyContent: 'center', alignItems: 'center' }}
                  >
                    No Data
                  </Stack>
                ) : (
                  materialTableData?.map((row) => (
                    <CollapsibleRow
                      key={row?.item?.id}
                      row={row}
                      materialRequested={materialRequested}
                    />
                  ))
                )}
              </Stack>
            )}
          </Card>
        </Grid>
      </Grid>
      {open && (
        <RequestMaterial
          open={open}
          handleModal={handleModal}
          materials={materialTableData}
        />
      )}
    </>
  );
};

export default MaterialPlanningTab;

// collapsible component for each row
const CollapsibleRow = ({ row, materialRequested, level = 0 }) => {
  const [open, setOpen] = useState(true);
  const theme = useTheme();

  const renderStatus = () => {
    if (materialRequested) {
      return (
        <Stack direction="row" gap={1}>
          {row?.reserved && (
            <LabelSuccess
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: 'fit-content',
                padding: '6px',
                borderRadius: '4px'
              }}
            >
              <CheckCircleOutline fontSize="small" />
              {row?.reserved?.qty}
            </LabelSuccess>
          )}
          {row?.purchase_processed && row?.production_processed && (
            <LabelWarning
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: 'fit-content',
                padding: '6px',
                borderRadius: '4px'
              }}
            >
              <EventAvailableOutlined fontSize="small" />
              {row?.purchase_processed?.qty || row?.production_processed?.qty}
            </LabelWarning>
          )}
          {row?.reserved && (
            <LabelError
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: 'fit-content',
                padding: '6px',
                borderRadius: '4px'
              }}
            >
              <PendingActionsOutlined fontSize="small" />
              {row?.reserved - row?.purchase_processed ||
                row.reserved - row?.production_processed}
            </LabelError>
          )}
        </Stack>
      );
    }
    return (
      <>
        {row?.isAvailable ? (
          <LabelSuccess>Available</LabelSuccess>
        ) : (
          <LabelWarning>Not Available</LabelWarning>
        )}
      </>
    );
  };

  return (
    <>
      <Box
        px={2}
        py={1}
        borderTop={1}
        minWidth={700}
        borderColor={theme.palette.divider}
        sx={{
          background: row?.IsMainProduct
            ? alpha(theme.palette.primary.light, 0.3)
            : level === 0
            ? ''
            : darken(
                alpha(theme.palette.background.default, 0.5), // Use the default background as the base
                Math.min(0.05 * level, 0.5) // Increase darkness as the level increases
              )
        }}
      >
        <Grid container alignItems="center">
          <Grid item xs={0.6}>
            {row?.itemBom?.length > 0 ? (
              <IconButton
                aria-label="expand row"
                size="small"
                onClick={() => setOpen(!open)}
              >
                {open ? (
                  <KeyboardArrowDownRounded />
                ) : (
                  <KeyboardArrowRightRounded />
                )}
              </IconButton>
            ) : null}
          </Grid>
          <Grid item xs={3.4}>
            <div>
              <Link href={`/product/view/${row?.item?.id}`} variant="h5" noWrap>
                {row?.item?.name}
              </Link>
              <Typography variant="subtitle1" fontSize={12} noWrap>
                {row?.item?.product_code}
              </Typography>
            </div>
          </Grid>
          <Grid item xs={2}>
            <Typography variant="h6" noWrap>
              {row?.item?.is_purchased && 'Purchased'}
              {row?.item?.is_manufactured && 'In-House'}
            </Typography>
          </Grid>
          <Grid item xs={2}>
            <Typography variant="h6" noWrap>
              {row?.requiredQty} {row?.uom?.name}
            </Typography>
          </Grid>
          <Grid item xs={2}>
            <Typography variant="h6" noWrap>
              {materialRequested
                ? row?.reservedQty
                  ? `${row.reservedQty} ${row?.uom?.name}`
                  : '-'
                : row?.inHandQty
                ? `${row.inHandQty} ${row?.uom?.name}`
                : '-'}
            </Typography>
          </Grid>
          <Grid item xs={2}>
            {renderStatus()}
          </Grid>
        </Grid>
      </Box>

      {/* Collapsible Section for Sub-items */}
      <Collapse in={open} timeout="auto" unmountOnExit>
        <Box>
          {row?.itemBom?.map((bomItem) => (
            <CollapsibleRow
              key={bomItem?.item?.id}
              row={bomItem}
              materialRequested={materialRequested}
              level={level + 1}
            />
          ))}
        </Box>
      </Collapse>
    </>
  );
};

CollapsibleRow.propTypes = {
  row: PropTypes.object,
  materialRequested: PropTypes.bool,
  level: PropTypes.number
};
