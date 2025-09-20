import { AddRounded } from '@mui/icons-material';
import {
  Button,
  Stack,
  Typography,
  TableContainer,
  TableRow,
  TableCell,
  TableBody,
  Box,
  Link,
  Card,
  useTheme,
  Divider,
  styled,
  Badge,
  Tooltip
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import {
  TableHeadWrapper,
  TableRowDivider,
  TableWrapper
} from 'src/components/Styled';
import moment from 'moment';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getDataAsync, selectData } from 'src/slices/dynamicSlice';
import { useSelector } from 'react-redux';
import Text from 'src/components/Text';

const AnimatedBadge = styled(Badge)(
  ({ theme }) => `
    
    .MuiBadge-badge {
        box-shadow: 0 0 0 2px ${theme.palette.background.paper};
        background-color: #44b700;
        color: #44b700;
        
        &::after {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border-radius: 50%;
            animation: ripple 1.2s infinite ease-in-out;
            border: 1px solid currentColor;
            content: "";
        }
    }
`
);

const ProductionPlans = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const theme = useTheme();
  const dispatch = useDispatch();
  // const data = useSelector(selectData);

  const tableHeaders = [
    t('Plan No'),
    t('Client'),
    t('Products'),
    t('Deadline')
  ];

  useEffect(() => {
    dispatch(
      getDataAsync({
        endPoint: 'production_plan'
      })
    );
  }, []);

  // console.log('data', data);
  const data = [
    {
      id: 1,
      number: '1234567890',
      items: [
        {
          product: {
            name: 'Product 1',
            product_code: 'P1'
          }
        },
        {
          product: {
            name: 'Product 2',
            product_code: 'P2'
          }
        }
      ],
      due_date: '2022-01-01'
    }
  ];

  return (
    <>
      <Stack
        direction="row"
        spacing={2}
        sx={{ mb: 3 }}
        justifyContent="space-between"
      >
        <Typography variant="h3" sx={{ mb: 2 }}>
          Production Plans
        </Typography>
        <Button variant="contained" color="primary" startIcon={<AddRounded />}>
          New Production Plan
        </Button>
      </Stack>

      {/* Table | Production Plans */}
      <Card>
        <Box px={3} pb={3}>
          <TableContainer>
            <TableWrapper>
              <TableHeadWrapper>
                <TableRow>
                  <TableCell sx={{ width: 0, p: 0 }}></TableCell>
                  {tableHeaders.map((header, index) => (
                    <TableCell key={index}>{header}</TableCell>
                  ))}
                </TableRow>
              </TableHeadWrapper>
              <TableBody>
                {!data || data?.length === 0 ? (
                  <>No Data</>
                ) : (
                  data?.map((item, index) => (
                    <>
                      <TableRow hover key={item?.id}>
                        <TableCell>
                          <Box>
                            <Tooltip title="production underway">
                              <AnimatedBadge
                                overlap="circular"
                                badgeContent="  "
                                variant="dot"
                              ></AnimatedBadge>
                            </Tooltip>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box>
                            <Link
                              href={`/production_plan/view/${item?.id}`}
                              variant="h5"
                              noWrap
                            >
                              {item?.number}
                            </Link>
                            {/* <Typography variant="subtitle1" fontSize={12} noWrap>
                            // {item?}
                          </Typography> */}
                          </Box>
                        </TableCell>
                        <TableCell>
                          <div>
                            <Typography variant="h5" noWrap>
                              {item?.sales_order?.client?.name}
                            </Typography>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <Typography variant="h5" noWrap>
                              {item?.items?.map(({ product }, index) => (
                                <span key={index}>{product?.name}, </span>
                              ))}
                            </Typography>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <Typography variant="h5" noWrap>
                              <Text color="">
                                {moment(item?.due_date).format('DD MMM YY')}
                              </Text>
                            </Typography>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRowDivider />
                    </>
                  ))
                )}
              </TableBody>
            </TableWrapper>
          </TableContainer>
        </Box>
      </Card>
    </>
  );
};

export default ProductionPlans;
