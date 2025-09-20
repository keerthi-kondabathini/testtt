import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import DocNumConfigTableRow from './DocNumConfigTableRow';
import { useSelector } from 'react-redux';
import { selectDocNumConfig } from 'src/slices/docNumConfigSlice';
import TableLoader from 'src/components/TableLoader';

const DocNumConfigTable = () => {
  const { docNumConfigs, status } = useSelector(selectDocNumConfig);
  return (
    <Paper variant="outlined">
      <TableContainer>
        <Table aria-label="department table" size="small">
          <TableHead>
            <TableRow>
              <TableCell width={'70%'}>Documents</TableCell>
              <TableCell width={'20%'}>number Series</TableCell>
              <TableCell width={'10%'}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {status.getDocNumConfig ? (
              <TableLoader rows={5} cols={3} />
            ) : (
              docNumConfigs.map((docNumConfig) => (
                <DocNumConfigTableRow
                  key={docNumConfig.id}
                  docNumConfig={docNumConfig}
                />
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default DocNumConfigTable;
