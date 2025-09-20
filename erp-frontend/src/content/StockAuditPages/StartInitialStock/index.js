import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import {
  Button,
  CircularProgress,
  Grid,
  Stack,
  Typography,
  Paper
} from '@mui/material';
import { Helmet } from 'react-helmet-async';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PageHeader from './PageHeader';
import { requestApi } from 'src/mocks/request';
import useDyFetchDataById from 'src/hooks/useDyFetchDataById';
import useRefMounted from 'src/hooks/useRefMounted';
import StockAuditEditLoader from '../StockAuditEdit/StockAuditEditLoader';

const StartInitialStock = () => {
  const navigate = useNavigate();
  const isMounted = useRefMounted();
  const [submitting, setSubmitting] = useState(false);
  const { currentItem, isFetching } = useDyFetchDataById();

  const handleStartInitialStock = async () => {
    setSubmitting(true);
    const payload = {
      endPoint: 'stock_audit',
      data: {
        audit_type: 'initial_stock',
        warehouse: currentItem?.id,
        status: 'in-progress'
      }
    };
    const response = await requestApi.createData(payload);
    if (response?.data) {
      navigate(`/stock_audit/add-initial-stock/${response.data.id}`);
    }
    if (isMounted.current) setSubmitting(false);
  };
  if (currentItem?.initial_stock_audit) {
    const stockAuditStatus = currentItem?.initial_stock_audit?.status;
    const stockAuditId = currentItem?.initial_stock_audit?.id;

    if (stockAuditStatus === 'in-progress') {
      return (
        <Navigate
          to={`/stock_audit/add-initial-stock/${stockAuditId}`}
          replace
        />
      );
    }

    if (
      stockAuditStatus === 'confirmed' ||
      stockAuditStatus === 'reconcilled'
    ) {
      return (
        <Navigate
          to={`/stock_audit/stock-reconciliation/${stockAuditId}`}
          replace
        />
      );
    }
  }
  if (isFetching) return <StockAuditEditLoader />;
  return (
    <>
      <Helmet>
        <title>Initial Stock</title>
      </Helmet>
      <PageTitleWrapper>
        <PageHeader currentItem={currentItem} />
      </PageTitleWrapper>

      <Paper
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '70vh'
        }}
      >
        <Grid
          container
          spacing={1}
          alignItems={'center'}
          justifyContent={'center'}
        >
          <Grid item xs={12} sm={10} md={7}>
            <Stack spacing={2} alignItems={'center'} textAlign={'center'} p={2}>
              <Typography variant="h6">
                Start the initial stock audit to record the current stock levels
                in your warehouse. After starting the audit, you will be able to
                add stock details, such as item names and quantities.
              </Typography>
              <Button
                variant="contained"
                disabled={submitting}
                startIcon={submitting && <CircularProgress size={'1rem'} />}
                onClick={handleStartInitialStock}
              >
                Start
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Paper>
    </>
  );
};

export default StartInitialStock;
