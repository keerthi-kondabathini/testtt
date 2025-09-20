import {
  Box,
  Divider,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { useSelector } from 'react-redux';
import { selectEmployeeData } from 'src/slices/employeeSlice';
import UserCard from './UserCard';
import DepartmentChip from './DepartmentChip';
import DepartmentList from './DepartmentList';
import DepartmentSearchBox from './DepartmentSearchBox';
import TableLoader from 'src/components/TableLoader';
import { selectLoggedUserData } from 'src/slices/authSlice';
import TableActions from './TableActions';

const UserManageTable = ({ handleFetchEmployee }) => {
  const { employees, status } = useSelector(selectEmployeeData);
  const { workspace } = useSelector(selectLoggedUserData);
  return (
    <Paper variant="outlined">
      <Box p={1}>
        <DepartmentSearchBox handleFetchEmployee={handleFetchEmployee} />
      </Box>
      <Divider />
      <TableContainer>
        <Table aria-label="department table" size="small">
          <TableHead>
            <TableRow>
              <TableCell width={'30%'}>User</TableCell>
              <TableCell width={'60%'}>Departments</TableCell>
              <TableCell width={'10%'}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {status.getEmployee && <TableLoader rows={5} cols={3} />}
            {!status.getEmployee &&
              employees?.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell>
                    <UserCard employee={employee} />
                  </TableCell>
                  <TableCell>
                    {employee?.is_workspace_admin ? (
                      <Typography variant="subtitle1">
                        {`${
                          employee?.user?.name || employee?.user?.username
                        } is a ${
                          workspace.owner === employee?.user.id
                            ? 'workspace owner'
                            : 'workspace admin'
                        } `}
                        <br /> with access to all departments and roles{' '}
                        {workspace.owner === employee?.user.id &&
                          'and can not be removed'}
                      </Typography>
                    ) : (
                      <Stack
                        direction={'row'}
                        gap={1}
                        flexWrap={'wrap'}
                        alignItems={'center'}
                      >
                        {employee.permissions.map(
                          (permission, permissionIdx) => (
                            <DepartmentChip
                              employee={employee}
                              permission={permission}
                              key={`permission_${permissionIdx}`}
                            />
                          )
                        )}
                        <DepartmentList employee={employee} />
                      </Stack>
                    )}
                  </TableCell>
                  <TableCell>
                    <TableActions employee={employee} />
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default UserManageTable;
