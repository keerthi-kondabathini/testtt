import {
  Box,
  Drawer,
  Link,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography
} from '@mui/material';
import moment from 'moment';
import { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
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

const WorkOrders = ({ open, handleClose, selectedItem, currentItem }) => {
  const { t } = useTranslation();
  const [workOrders, setWorkOrders] = useState([]);

  useEffect(() => {
    const getWorkOrders = async () => {
      const payload = {
        endPoint: 'work_order',
        query: {
          product: selectedItem?.item?.id,
          production_plan: currentItem?.id
        },
        populate: ['product', 'uom']
      };
      const res = await requestApi.getData(payload);
      if (res.data) {
        setWorkOrders(res?.data?.data);
      }
    };

    getWorkOrders();
  }, []);

  const renderStatus = (item) => {
    return (
      <>
        {item?.status === 'WAITING' ? (
          <LabelError>{t('Waiting')}</LabelError>
        ) : item?.status === 'COMPLETED' ? (
          <LabelSuccess>{t('Completed')}</LabelSuccess>
        ) : item?.status === 'ONGOING' ? (
          <LabelWarning>{t('Ongoing')}</LabelWarning>
        ) : null}
      </>
    );
  };

  const tableHeaders = [t('Work Order'), t('Schedule'), t('Status')];

  return (
    <Drawer anchor={'right'} open={open} onClose={handleClose}>
      <Box sx={{ p: 2, minWidth: '500px' }}>
        <Typography variant="h4" mt={2}>
          {selectedItem?.item?.name} - WO
        </Typography>
        <TableContainer>
          <TableWrapper>
            <TableHeadWrapper>
              <TableRow>
                {tableHeaders?.map((header, index) => (
                  <TableCell key={index}>{header}</TableCell>
                ))}
              </TableRow>
            </TableHeadWrapper>
            <TableBody>
              {!workOrders || workOrders?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={tableHeaders?.length}>
                    <div>No Data</div>
                  </TableCell>
                </TableRow>
              ) : (
                workOrders?.map((item, index) => (
                  <Fragment key={`${item?.id}_${index}`}>
                    <TableRow hover>
                      <TableCell>
                        <Box>
                          <Link
                            href={`/work_order/view/${item?.id}`}
                            variant="h5"
                            noWrap
                          >
                            {item?.number}
                          </Link>
                          <Typography variant="subtitle1" fontSize={12} noWrap>
                            {item?.quantity} {item?.uom?.name}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Typography variant="subtitle1" fontSize={12} noWrap>
                            {item?.start_date
                              ? moment(item?.start_date).format('D MMM Y')
                              : ''}
                          </Typography>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>{renderStatus(item)}</div>
                      </TableCell>
                    </TableRow>
                    <TableRowDivider />
                  </Fragment>
                ))
              )}
            </TableBody>
          </TableWrapper>
        </TableContainer>
      </Box>
    </Drawer>
  );
};

WorkOrders.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
  selectedItem: PropTypes.object,
  currentItem: PropTypes.object
};

export default WorkOrders;
