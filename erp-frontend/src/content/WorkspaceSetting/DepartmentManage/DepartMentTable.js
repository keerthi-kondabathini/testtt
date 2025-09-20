import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useSelector } from 'react-redux';
import { selectDepartmentData } from 'src/slices/departmentSlice';
import DepartTableRow from './DepartTableRow';
import TableLoader from 'src/components/TableLoader';

const DepartmentTable = () => {
  const { status, departments = [] } = useSelector(selectDepartmentData);

  return (
    <TableContainer component={Paper}>
      <Table aria-label="department table" size="small">
        <TableHead>
          <TableRow>
            <TableCell width={'25%'}>Departments</TableCell>
            <TableCell width={'55%'}>Associated Modules</TableCell>
            <TableCell width={'20%'}></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {status.getDepartment ? (
            <TableLoader rows={5} cols={3} />
          ) : (
            departments?.map((department) => (
              <DepartTableRow key={department.id} department={department} />
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default DepartmentTable;
