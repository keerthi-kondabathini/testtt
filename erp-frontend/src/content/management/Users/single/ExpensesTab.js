import {
  Button,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import { useTranslation } from 'react-i18next';

const sections = [
  {
    title: 'Expense Requests',
    subtitle: '',
    expenses: [
      {
        id: 1,
        expense: 'Business Trip Expense',
        category_value: '22/05 - 22/06/2024',
        status: 'Approved',
        Actions: 'Cancel'
      },
      {
        id: 2,
        expense: 'Business Trip Expense',
        category_value: '22/05 - 22/06/2024',
        status: 'Pending',
        Actions: 'Cancel'
      }
    ]
  }
];

const ExpensesTab = () => {
  const { t } = useTranslation();
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>{t('Expense')}</TableCell>
                    <TableCell>{t('Category & Value')}</TableCell>
                    <TableCell>{t('Status')}</TableCell>
                    <TableCell align="right">{t('Actions')}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sections[0]?.expenses?.map(
                    ({ id, expense, category_value, status }) => (
                      <TableRow key={id} hover>
                        <TableCell>{expense}</TableCell>
                        <TableCell>{category_value}</TableCell>
                        <TableCell>{status}</TableCell>
                        <TableCell align="right">
                          <Button variant="outlined">Cancel</Button>
                        </TableCell>
                      </TableRow>
                    )
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ExpensesTab;
