import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import numeral from 'numeral';
import PropTypes from 'prop-types';
import {
  Tooltip,
  Divider,
  Box,
  Card,
  Checkbox,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TableContainer,
  Typography,
  useTheme,
  Icon,
} from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import CheckIcon from '@mui/icons-material/Check';


import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';


const applyFilters = (cryptoOrders, filters) => {
  return cryptoOrders.filter((cryptoOrder) => {
    let matches = true;

    if (filters.status && cryptoOrder.status !== filters.status) {
      matches = false;
    }

    return matches;
  });
};

const applyPagination = (cryptoOrders, page, limit) => {
  return cryptoOrders.slice(page * limit, page * limit + limit);
};

const EmployeList = ({ cryptoOrders }) => {
  const { t } = useTranslation();

  const { employee } = useSelector((state) => state.hrReducer)
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(5);
  const [allEmployee, setAllEmployee] = useState([])




  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleLimitChange = (event) => {
    setLimit(parseInt(event.target.value));
  };

  const filteredCryptoOrders = applyFilters(cryptoOrders);


  useEffect(() => {
    setAllEmployee(employee.data)
  }, [employee])



  return (
    <Card>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {/* <TableCell>{t('SI/N')}</TableCell> */}
              <TableCell>{t('Staff Name')}</TableCell>
              <TableCell>{t('Department')}</TableCell>
              <TableCell>{t('Name')}</TableCell>
              <TableCell align="left" style={{ width: '237px' }}>{t('Department Admin')}</TableCell>
              <TableCell >{t('Status')}</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {allEmployee?.map((data, id) => {
              return (
                <TableRow
                  hover
                  key={id}
                >
                  <TableCell>
                    <Typography
                      variant="body1"
                      fontWeight="bold"
                      color="text.primary"
                      gutterBottom
                      noWrap
                    >
                      {data?.user?.name}
                    </Typography>

                  </TableCell>
                  <TableCell>
                    <Typography
                      variant="body1"
                      fontWeight="bold"
                      color="text.primary"
                      gutterBottom
                      noWrap
                    >
                      {data?.department?.name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography
                      variant="body1"
                      fontWeight="bold"
                      color="text.primary"
                      gutterBottom
                      noWrap
                    >
                      {data?.firstname} {data?.lastname}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {/* {data?.isDepartmentAdmin ? <ClearIcon style={{ color: "red", fontSize: "32px", marginLeft: "54px" }} /> : <CheckIcon style={{ color: "green", fontSize: "32px", marginLeft: "54px" }} />} */}
                    {data?.isDepartmentAdmin ? <CheckIcon style={{ color: "green", fontSize: "32px", marginLeft: "54px" }} /> : <ClearIcon style={{ color: "red", fontSize: "32px", marginLeft: "54px" }} />}


                  </TableCell>
                  <TableCell>
                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                      <span style={{ backgroundColor: 'rgb(87, 202, 34)', padding: '5px', borderRadius: '5px' }}></span>
                      <span style={{ marginLeft: '5px' }}>Active</span>
                    </div>
                  </TableCell>

                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <Box p={2}>
        <TablePagination
          component="div"
          count={filteredCryptoOrders.length}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleLimitChange}
          page={page}
          rowsPerPage={limit}
          rowsPerPageOptions={[5, 10, 25, 30]}
        />
      </Box>
    </Card>
  );
};

EmployeList.propTypes = {
  cryptoOrders: PropTypes.array.isRequired
};

EmployeList.defaultProps = {
  cryptoOrders: []
};

export default EmployeList;

