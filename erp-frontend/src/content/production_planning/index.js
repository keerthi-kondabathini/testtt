import { ArrowRight, CalendarMonthTwoTone } from '@mui/icons-material';
import {
  Box,
  Button,
  Card,
  Divider,
  Link,
  Stack,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
  useTheme
} from '@mui/material';
import moment from 'moment';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import {
  TableHeadWrapper,
  TableRowDivider,
  TableWrapper
} from 'src/components/Styled';

import Text from 'src/components/Text';
import { getDataAsync, selectData } from 'src/slices/dynamicSlice';

const ProductionPlanning = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const data = useSelector(selectData);

  const tableHeaders = [
    'Orders',
    'Quantity',
    'Deadline',
    'Schedule',
    'Progress'
  ];

  useEffect(() => {
    dispatch(
      getDataAsync({
        endPoint: 'work_order',
        populate: ['product', 'sales_order']
      })
    );
  }, []);

  console.log('data', data);

  return (
    <>
      <Typography variant="h3" sx={{ mb: 2 }}>
        Production Planning
      </Typography>
      <Stack
        direction="row"
        spacing={2}
        sx={{ mb: 3 }}
        justifyContent="space-between"
      >
        <Typography variant="subtitle2">
          Take the stress out of production planning! <br />
          We offer a simple and intuitive experience to help you succeed.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<CalendarMonthTwoTone />}
        >
          Production Schedule
        </Button>
      </Stack>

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
              {t('Work Orders')}
            </Typography>
          </Box>
        </Box>
        <Divider />
        <Box px={3} pb={3}>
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
                {data?.map((item, index) => (
                  <>
                    <TableRow hover key={item?.id}>
                      <TableCell>
                        <Box>
                          <Link
                            href={`/items/view/${item?.product?.id}`}
                            variant="h5"
                            noWrap
                          >
                            {item?.product?.name}
                          </Link>
                          <Typography variant="subtitle1" fontSize={12} noWrap>
                            {item?.product?.product_code}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Typography variant="h5" noWrap>
                            {item?.quantity} units
                          </Typography>
                        </div>
                      </TableCell>
                      {/* <TableCell>
                      <div>
                        <LabelError>{t('Pending')}</LabelError>
                      </div>
                    </TableCell> */}
                      <TableCell>
                        <div>
                          <Typography variant="h5" noWrap>
                            <Text color="">
                              {moment(item?.sales_order?.due_date).format(
                                'DD MMM YY'
                              )}
                            </Text>
                          </Typography>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Typography variant="h5" noWrap>
                            <Text color="">
                              {item?.start_date
                                ? moment(item?.start_date)
                                : '--'}{' '}
                              - {item?.end_date ? moment(item?.end_date) : '--'}
                            </Text>
                          </Typography>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            endIcon={<ArrowRight />}
                            onClick={() =>
                              navigate(`/work_order/view/${item?.id}`)
                            }
                          >
                            Start Manufacturing
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRowDivider />
                  </>
                ))}
              </TableBody>
            </TableWrapper>
          </TableContainer>
        </Box>
      </Card>
    </>
  );
};

export default ProductionPlanning;
