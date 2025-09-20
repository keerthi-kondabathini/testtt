import {
  alpha,
  Box,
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
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import {
  KeyboardArrowDownRounded,
  KeyboardArrowRightRounded
} from '@mui/icons-material';

import { LabelError, LabelSuccess, LabelWarning } from 'src/components/Styled';
import { useProductionPlan } from './useProductionPlan';

const SummaryTab = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { materialTableData, loading } = useProductionPlan();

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
                  {t('Summary')}
                </Typography>
              </Box>
            </Box>
            <Box px={2} py={1} textTransform="uppercase" minWidth={700}>
              <Grid container alignItems="center">
                <Grid item xs={0.6}></Grid>
                <Grid item xs={3.4}>
                  <Typography variant="subtitle1">Product</Typography>
                </Grid>
                <Grid item xs={2}>
                  <Typography variant="subtitle1">Required</Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography variant="subtitle1">
                    Material Availability
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography variant="subtitle1">
                    Production Progress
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
                    <CollapsibleRow key={row?.item?.id} row={row} />
                  ))
                )}
              </Stack>
            )}
          </Card>
        </Grid>
      </Grid>
    </>
  );
};

export default SummaryTab;

const CollapsibleRow = ({ row, level = 0 }) => {
  const [open, setOpen] = useState(true);
  const theme = useTheme();
  const { t } = useTranslation();

  const renderAvailability = () => {
    return (
      <>
        {row?.fulfilledBy === 'PENDING' ? (
          <LabelError>{t('Pending')}</LabelError>
        ) : row?.fulfilledBy === 'RESERVED' ? (
          <LabelSuccess>{t('Reserved')}</LabelSuccess>
        ) : row?.fulfilledBy === 'FULFILLED_DATE' ? (
          <LabelWarning>{t('Fulfilled Date')}</LabelWarning>
        ) : null}
      </>
    );
  };

  const renderProductionProgress = () => {
    return <></>;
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
              {row?.requiredQty}
            </Typography>
          </Grid>
          <Grid item xs={3}>
            {renderAvailability()}
          </Grid>
          <Grid item xs={3}>
            {renderProductionProgress()}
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
              level={level + 1}
            />
          ))}
        </Box>
      </Collapse>
    </>
  );
};
