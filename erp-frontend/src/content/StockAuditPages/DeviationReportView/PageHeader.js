import {
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  alpha,
  styled
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import ArrowBackTwoToneIcon from '@mui/icons-material/ArrowBackTwoTone';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import useRefMounted from 'src/hooks/useRefMounted';
import { requestApi } from 'src/mocks/request';
import { useFormikContext } from 'formik';

const RootWrapper = styled(Box)(
  () => `
          flex: 1;
      `
);

const IconButtonWrapper = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.8)
  }
}));

function PageHeader({ currentItem, setCurrentItem }) {
  const navigate = useNavigate();
  const [isLoading, setLoading] = useState(null);
  const { status, approval_status } = currentItem;
  let handleReconcile = async () => {
    setLoading('status');
    const payload = {
      endPoint: 'stock_audit',
      id: currentItem.id,
      data: {
        status: 'reconcilled'
      }
    };
    await requestApi.updateData(payload);
    setCurrentItem({ ...currentItem, status: 'reconcilled' });
    setLoading(null);
  };
  const handleSendApproval = async () => {
    setLoading('approval');
    const payload = {
      endPoint: 'approval',
      data: {
        entity: 'stock_audit',
        document_id: currentItem.id
      }
    };
    await requestApi.createData(payload);
    setCurrentItem({ ...currentItem, approval_status: 'PENDING' });
    setLoading(null);
  };
  return (
    <RootWrapper>
      <Grid
        container
        justifyContent="space-between"
        alignItems="center"
        spacing={1}
      >
        <Grid item>
          <Stack direction={'row'} alignItems={'center'} spacing={1}>
            <Typography variant="h3" component="h3" gutterBottom>
              Stock Deviation Report
            </Typography>
            {currentItem?.audit_type === 'initial_stock' && (
              <Typography variant="body2" gutterBottom>
                {currentItem?.warehouse?.name}
              </Typography>
            )}
          </Stack>
        </Grid>
        <Grid item>
          <Stack direction={'row'} spacing={0.5}>
            {status !== 'reconcilled' && (
              <Button
                variant="outlined"
                size="small"
                type="submit"
                disabled={isLoading}
                startIcon={
                  isLoading === 'status' && <CircularProgress size={'1rem'} />
                }
                onClick={handleReconcile}
              >
                Confirm
              </Button>
            )}
            {approval_status === 'NOT SUBMITTED' && (
              <Button
                variant="outlined"
                size="small"
                type="submit"
                disabled={isLoading}
                startIcon={
                  isLoading === 'approval' ? (
                    <CircularProgress size={'1rem'} />
                  ) : (
                    <SendIcon size={'1rem'} />
                  )
                }
                onClick={handleSendApproval}
              >
                Send For Approval
              </Button>
            )}

            <Tooltip title={`Go back`}>
              <IconButtonWrapper
                disabled={isLoading}
                onClick={() => navigate(-1)}
              >
                <ArrowBackTwoToneIcon />
              </IconButtonWrapper>
            </Tooltip>
          </Stack>
        </Grid>
      </Grid>
    </RootWrapper>
  );
}

export default PageHeader;
