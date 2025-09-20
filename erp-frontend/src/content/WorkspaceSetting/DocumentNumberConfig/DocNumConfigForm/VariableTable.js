import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';

const VariableTable = () => {
  return (
    <Paper variant="outlined">
      <TableContainer>
        <Table aria-label="department table" size="small">
          <TableHead>
            <TableRow>
              <TableCell width={'30%'}>Variables</TableCell>
              <TableCell width={'60%'}>Description</TableCell>
              <TableCell width={'10%'}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.from({ length: 3 }).map((_, index) => (
              <VariableTableRow key={index} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default VariableTable;

function VariableTableRow() {
  return (
    <TableRow>
      <TableCell>[Product]</TableCell>
      <TableCell>denotes product initials, eg. ph for phone </TableCell>
      <TableCell>
        <Button
          variant="text"
          size="small"
          onClick={() => toast.success('added')}
          startIcon={<AddIcon />}
        >
          Add
        </Button>
      </TableCell>
    </TableRow>
  );
}
