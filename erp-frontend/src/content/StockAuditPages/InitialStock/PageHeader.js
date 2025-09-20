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
import ArrowBackTwoToneIcon from '@mui/icons-material/ArrowBackTwoTone';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import ConfirmationModal from 'src/components/ConfirmationModal';
import { requestApi } from 'src/mocks/request';
import SyncIcon from '@mui/icons-material/Sync';
import { useFormikContext } from 'formik';
import useRefMounted from 'src/hooks/useRefMounted';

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

function PageHeader({ currentItem, stockAdding }) {
  const { values } = useFormikContext();
  const navigate = useNavigate();
  const isMounted = useRefMounted();
  const [modalOpen, setModalOpen] = useState(false);
  const [stockSubmitting, setStockSubmitting] = useState(false);
  const handleSubmitStock = async () => {
    setStockSubmitting(true);
    const payload = {
      endPoint: 'stock_audit',
      id: currentItem.id,
      data: {
        status: 'confirmed'
      }
    };
    await requestApi.updateData(payload);
    if (isMounted.current) setStockSubmitting(false);
    navigate(`/stock_audit/stock-reconciliation/${currentItem.id}`);
  };

  // Check if any product is new or updated
  const isSync = values?.products?.some(
    (item) => !item.id || (item.id && item.isUpdate)
  );

  return (
    <RootWrapper>
      <Grid
        container
        justifyContent="space-between"
        alignItems="center"
        spacing={1}
      >
        <Grid item>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Stack direction={'row'} alignItems={'center'} spacing={1}>
              <Typography variant="h3" component="h3" gutterBottom>
                Initial Stock
              </Typography>
              <Typography variant="body2" gutterBottom>
                {currentItem?.warehouse?.name}
              </Typography>
            </Stack>
          </Box>
        </Grid>
        <Grid item>
          <Stack direction={'row'} spacing={0.5}>
            <Button
              variant="outlined"
              color="primary"
              size="small"
              type="submit"
              disabled={!isSync || stockAdding || stockSubmitting}
              startIcon={
                (isSync && !stockAdding && <SyncIcon fontSize="1rem" />) ||
                (stockAdding && <CircularProgress size={'1rem'} />)
              }
            >
              Save
            </Button>
            <Button
              variant="contained"
              size="small"
              disabled={stockAdding || isSync || !values?.products?.length}
              onClick={() => setModalOpen(true)}
            >
              Submit
            </Button>
            <Tooltip title={`Go back`}>
              <IconButtonWrapper
                disabled={stockAdding}
                onClick={() => navigate(-1)}
              >
                <ArrowBackTwoToneIcon />
              </IconButtonWrapper>
            </Tooltip>
          </Stack>
        </Grid>
      </Grid>
      <ConfirmationModal
        title={`Submit Stock Entry`}
        description={
          'This will submit the stock records and lock the entries. You will not be able to add or modify stock entries afterward. Are you sure you want to proceed?'
        }
        confirmBtnConfig={{
          name: 'Confirm',
          variant: 'contained',
          color: 'primary'
        }}
        wayOutBtnConfig={{
          name: 'Cancel',
          variant: 'outlined',
          color: 'warning'
        }}
        isLoading={stockSubmitting}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={() => handleSubmitStock()}
      />
    </RootWrapper>
  );
}

export default PageHeader;

// import {
//   Box,
//   Button,
//   CircularProgress,
//   Grid,
//   IconButton,
//   Stack,
//   Tooltip,
//   Typography,
//   alpha,
//   styled
// } from '@mui/material';
// import ArrowBackTwoToneIcon from '@mui/icons-material/ArrowBackTwoTone';
// import InventoryIcon from '@mui/icons-material/Inventory';
// import { useNavigate } from 'react-router-dom';
// import InfoIcon from '@mui/icons-material/Info';
// import { useState } from 'react';
// import CustomPopover from 'src/components/CustomPopover';

// const RootWrapper = styled(Box)(
//   () => `
//             flex: 1;
//         `
// );

// const IconButtonWrapper = styled(IconButton)(({ theme }) => ({
//   backgroundColor: theme.palette.primary.main,
//   color: theme.palette.primary.contrastText,
//   '&:hover': {
//     backgroundColor: alpha(theme.palette.primary.main, 0.8)
//   }
// }));

// function PageHeader({ setModalOpen, endPoint, currentItem, submitting }) {
//   const navigate = useNavigate();
//   const [anchorEl, setAnchorEl] = useState(null);
//   const handleShowInfo = (event) => {
//     event.stopPropagation();
//     setAnchorEl(anchorEl ? null : event.currentTarget);
//   };

//   return (
//     <RootWrapper>
//       <Grid
//         container
//         justifyContent="space-between"
//         alignItems="center"
//         spacing={1}
//       >
//         <Grid item>
//           <Box
//             display="flex"
//             alignItems="center"
//             justifyContent="space-between"
//           >
//             <Stack direction={'row'} alignItems={'center'} spacing={1}>
//               <Typography variant="h3" component="h3" gutterBottom>
//                 Initial Stock
//               </Typography>
//               <Typography variant="body2" gutterBottom>
//                 {endPoint === 'stock_audit'
//                   ? currentItem?.warehouse?.name
//                   : currentItem?.name}
//               </Typography>
//             </Stack>
//           </Box>
//         </Grid>
//         <Grid item>
//           <Stack direction={'row'} spacing={0.5}>
//             <Button
//               variant="outlined"
//               size="small"
//               disabled={submitting}
//               startIcon={<InventoryIcon size={'1rem'} />}
//               onClick={() => setModalOpen(true)}
//               endIcon={
//                 <IconButton
//                   color="primary"
//                   size="small"
//                   onClick={handleShowInfo}
//                 >
//                   <InfoIcon fontSize="small" />
//                 </IconButton>
//               }
//             >
//               Confirm Stock Entry
//             </Button>
//             <Button
//               variant="outlined"
//               color="primary"
//               size="small"
//               type="submit"
//               startIcon={submitting && <CircularProgress size={'1rem'} />}
//               disabled={submitting}
//             >
//               Add Stock Entry
//             </Button>
//             <Tooltip title={`Go back`}>
//               <IconButtonWrapper
//                 disabled={submitting}
//                 onClick={() => navigate(-1)}
//               >
//                 <ArrowBackTwoToneIcon />
//               </IconButtonWrapper>
//             </Tooltip>
//           </Stack>
//         </Grid>
//       </Grid>
//       <CustomPopover
//         anchorEl={anchorEl}
//         open={Boolean(anchorEl)}
//         onClose={handleShowInfo}
//       >
//         <Typography variant="body2" p={1} maxWidth={300}>
//           This will submit the stock records and lock the entries. You will not
//           be able to add or modify stock entries afterward.
//         </Typography>
//       </CustomPopover>
//     </RootWrapper>
//   );
// }

// export default PageHeader;
