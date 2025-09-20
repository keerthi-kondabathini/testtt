import {
  EngineeringRounded,
  EventAvailableRounded,
  MoreVertRounded,
  ReceiptLongRounded,
  VisibilityRounded
} from '@mui/icons-material';
import {
  alpha,
  IconButton,
  Menu,
  MenuItem,
  styled,
  TableCell,
  useTheme
} from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import PropTypes from 'prop-types';
import GeneratePurchaseRequest from './GeneratePurchaseRequest';
import RequestProduction from './RequestProduction';
import ReserveProduct from './ReserveProduct';

const StyledMenu = styled((props) => (
  <Menu
    elevation={3}
    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    transformOrigin={{ vertical: 'top', horizontal: 'right' }}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: 8,
    marginTop: theme.spacing(1),
    minWidth: 100,
    color:
      theme.palette.mode === 'light'
        ? 'rgb(55, 65, 81)'
        : theme.palette.grey[300],
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
    '& .MuiMenu-list': {
      padding: '4px'
    },
    '& .MuiMenuItem-root': {
      borderRadius: 6,
      '& .MuiSvgIcon-root': {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5)
      },
      '&:active': {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity
        )
      }
    }
  }
}));

const ActionTableCell = ({ row, currentItem, setCurrentItem }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [reserveOpen, setReserveOpen] = useState(false);
  const [purchaseRequestOpen, setPurchaseRequestOpen] = useState(false);
  const [requestProductionOpen, setRequestProductionOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const isActionMenuOpen = Boolean(anchorEl);

  const handleActionMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleReserveProduct = () => {
    setReserveOpen((prev) => !prev);
  };

  const handlePurchaseRequest = () => {
    setPurchaseRequestOpen((prev) => !prev);
  };

  const handleRequestProduction = () => {
    setRequestProductionOpen((prev) => !prev);
  };

  const renderMenuItems = () => {
    if (row?.product?.is_purchased) {
      return (
        <MenuItem
          disableRipple
          onClick={handlePurchaseRequest}
          disabled={row?.purchase_processed?.qty >= row?.qty}
        >
          <ReceiptLongRounded />
          Generate PR
        </MenuItem>
      );
    } else {
      return (
        <MenuItem
          disableRipple
          onClick={handleRequestProduction}
          disabled={row?.production_processed?.qty >= row?.qty}
        >
          <EngineeringRounded />
          Request Production
        </MenuItem>
      );
    }
  };

  return (
    <>
      <TableCell
        sx={{
          position: 'sticky',
          right: 0,
          zIndex: 10,
          padding: 0.2,
          bgcolor:
            theme.palette.mode === 'light'
              ? 'white'
              : theme.palette.background.default
        }}
      >
        <div>
          <IconButton
            id="action-option-menu"
            aria-controls={
              isActionMenuOpen ? 'action-customized-menu' : undefined
            }
            aria-haspopup="true"
            aria-expanded={isActionMenuOpen ? 'true' : undefined}
            onClick={handleActionMenu}
          >
            <MoreVertRounded />
          </IconButton>

          <StyledMenu
            id="demo-customized-menu"
            MenuListProps={{
              'aria-labelledby': 'action-option-menu'
            }}
            anchorEl={anchorEl}
            open={isActionMenuOpen}
            onClose={handleClose}
          >
            <MenuItem
              disableRipple
              onClick={handleReserveProduct}
              disabled={row?.reserved?.qty >= row?.qty}
            >
              <EventAvailableRounded />
              Reserve Product
            </MenuItem>
            {renderMenuItems()}
            <MenuItem
              disableRipple
              onClick={() => navigate(`/product/view/${row?.product?.id}`)}
            >
              <VisibilityRounded />
              View Product
            </MenuItem>
          </StyledMenu>
        </div>
      </TableCell>

      {reserveOpen && (
        <ReserveProduct
          open={reserveOpen}
          handleModal={handleReserveProduct}
          selectedItem={row}
          currentItem={currentItem}
          setCurrentItem={setCurrentItem}
          handleClose={handleClose}
        />
      )}

      {requestProductionOpen && (
        <RequestProduction
          open={requestProductionOpen}
          setOpen={setRequestProductionOpen}
          handleModal={handleRequestProduction}
          selectedItem={row}
          currentItem={currentItem}
          setCurrentItem={setCurrentItem}
          handleClose={handleClose}
        />
      )}

      {purchaseRequestOpen && (
        <GeneratePurchaseRequest
          open={purchaseRequestOpen}
          setOpen={setPurchaseRequestOpen}
          handleModal={handlePurchaseRequest}
          currentItem={currentItem}
          setCurrentItem={setCurrentItem}
          purchasedItems={[row]}
          handleClose={handleClose}
        />
      )}
    </>
  );
};

ActionTableCell.propTypes = {
  row: PropTypes.object,
  currentItem: PropTypes.object,
  setCurrentItem: PropTypes.func
};

export default ActionTableCell;
