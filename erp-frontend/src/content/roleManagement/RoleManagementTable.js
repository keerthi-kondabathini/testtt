import {
  Autocomplete,
  Box,
  Card,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import RMTabelRow from './RMTableRow';
import { selectRoles } from 'src/slices/roleManagementSlice';
import { selectAppConfigData } from 'src/slices/appConfigSlice';
const RoleManagementTable = () => {
  const { entities, platforms } = useSelector(selectAppConfigData);
  const [filteredData, setFilteredData] = useState([]);
  const roles = useSelector(selectRoles);
  const [roleType, setRoleType] = useState(null);
  const [platformType, setPlatformType] = useState(null);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(5);
  const [query, setQuery] = useState('');
  const handlePageChange = async (_event, newPage) => {
    setPage(newPage);
  };
  const handleLimitChange = async (event) => {
    setPage(0);
    setLimit(parseInt(event.target.value));
  };
  const handleSearchChange = (e) => {
    setQuery(e.target.value);
  };
  const getFilterData = async () => {
    const filteredData = entities.filter((name) =>
      name.toLowerCase().includes(query !== '' ? query.toLowerCase() : '')
    );
    setPage(0);
    setFilteredData(filteredData);
  };
  useEffect(() => {
    let clearTime = setTimeout(() => {
      getFilterData();
    }, 500);
    return () => {
      clearTimeout(clearTime);
    };
  }, [query]);
  return (
    <>
      <Card sx={{ padding: 2 }}>
        <Typography
          marginBottom={2}
          marginLeft={1}
          variant="h4"
          component="h3"
          gutterBottom
        >
          Manage Role Permissons
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Autocomplete
            sx={{ width: 300 }}
            disablePortal
            loading={true}
            onChange={(event, value) => setRoleType(value)}
            options={roles}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option.name}
            renderInput={(params) => (
              <TextField fullWidth {...params} label="Select Role" />
            )}
          />
          <Autocomplete
            sx={{ width: 300 }}
            disablePortal
            onChange={(event, value) =>
              setPlatformType(value ? value.endpoint : '')
            }
            options={platforms}
            isOptionEqualToValue={(option, value) =>
              option.endpoint === value.endpoint
            }
            getOptionLabel={(option) => option.platform_name}
            renderInput={(params) => (
              <TextField fullWidth {...params} label="Select Platform" />
            )}
          />
        </Box>
        {roleType && platformType && (
          <>
            <TableContainer sx={{ marginTop: 2 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell colSpan={2}>
                      <Stack
                        direction={'row'}
                        alignItems={'center'}
                        spacing={1}
                      >
                        <Box>Model</Box>
                        <TextField
                          sx={{ textTransform: 'lowercase' }}
                          label="Search Model"
                          variant="outlined"
                          onChange={handleSearchChange}
                        />
                      </Stack>
                    </TableCell>
                    <TableCell>Create</TableCell>
                    <TableCell>View</TableCell>
                    <TableCell>Update</TableCell>
                    <TableCell>Delete</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(query && filteredData.length === 0) ||
                  entities.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6}>
                        <Typography
                          variant="h4"
                          component="h3"
                          gutterBottom
                          color={'error'}
                          textAlign={'center'}
                        >
                          No Data found
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    (query !== '' ? filteredData : entities)
                      .slice(page * limit, page * limit + limit)
                      .map((endPoint, index) => (
                        <RMTabelRow
                          key={`endPoint_${index}`}
                          roleType={roleType}
                          endPoint={endPoint}
                          page={page}
                          limit={limit}
                          platformType={platformType}
                        />
                      ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <Box p={2}>
              <TablePagination
                component="div"
                count={
                  filteredData.length > 0 || query
                    ? filteredData.length
                    : entities.length
                }
                onPageChange={handlePageChange}
                onRowsPerPageChange={handleLimitChange}
                page={page}
                rowsPerPage={limit}
                rowsPerPageOptions={[1, 2, 5, 10, 15]}
              />
            </Box>
          </>
        )}
      </Card>
    </>
  );
};

export default RoleManagementTable;
