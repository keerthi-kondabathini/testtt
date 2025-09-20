/* eslint-disable react/prop-types */
import { CalendarTodayTwoTone } from '@mui/icons-material';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tabs,
  Tooltip,
  Typography,
  styled,
  useTheme
} from '@mui/material';
import { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';

const AvatarWrapper = styled(Avatar)(
  ({ theme }) => `
    width: ${theme.spacing(5)};
    height: ${theme.spacing(5)};
`
);

const TabsWrapper = styled(Tabs)(
  () => `
    .MuiTabs-scrollableX {
      overflow-x: auto !important;

      .MuiTabs-indicator {
        box-shadow: none;
      }
    }
`
);

const sections = [
  {
    title: 'Leaves Overview',
    subtitle: '',
    fields: [
      {
        itemAvatar: '',
        primaryText: 'Casual Leave',
        available: '22',
        used: '22'
      },
      {
        itemAvatar: '',
        primaryText: 'Paid Leave',
        available: '',
        used: ''
      },
      {
        itemAvatar: '',
        primaryText: 'Unpaid Leave',
        available: '',
        used: ''
      },
      {
        itemAvatar: '',
        primaryText: 'Parental Leave',
        available: '',
        used: ''
      },
      {
        itemAvatar: '',
        primaryText: 'Sick Leave',
        available: '',
        used: ''
      }
    ]
  },
  {
    title: 'Upcoming Leaves & Holidays',
    subtitle: '',
    leave_holidays: [
      { id: 1, text: 'Leave for Family Function, 22/05/2024', type: 'leave' },
      { id: 2, text: 'Holi, 20/05/2024', type: 'holiday' }
    ]
  },
  {
    title: 'Leave Requests',
    subtitle: '',
    leaves: [
      {
        id: 1,
        leave: 'Leave for family Trip',
        duration: '22/05 - 22/06/2024',
        status: 'approved',
        Actions: ['cancel']
      },
      {
        id: 2,
        leave: 'Leave for family Trip',
        duration: '14/07 - 18/07/2024',
        status: 'approved',
        Actions: ['cancel']
      }
    ]
  }
];

function LeaveTab() {
  return (
    <Grid container spacing={3}>
      {sections?.map((section, index) => (
        <LeaveSection
          key={index}
          title={section?.title}
          subtitle={section?.subtitle}
          fields={section?.fields}
          leaves={section?.leaves}
          leave_holidays={section?.leave_holidays}
        />
      ))}
    </Grid>
  );
}

export default LeaveTab;

const LeaveSection = ({ title, subtitle, fields, leaves, leave_holidays }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [currentTab, setCurrentTab] = useState('all');

  const tabs = [
    { value: 'all', label: t('All') },
    { value: 'leaves', label: t('Leaves') },
    { value: 'holidays', label: t('Holidays') }
  ];

  const handleTabsChange = (_event, value) => {
    setCurrentTab(value);
  };

  const handleChangePage = (_event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <>
      {(title === 'Leaves Overview' || title === 'Leave Requests') && (
        <Grid item xs={8}>
          <Box pb={2}>
            <Typography variant="h3">{t(title)}</Typography>
            <Typography variant="subtitle2">{t(subtitle)}</Typography>
          </Box>
          {title === 'Leaves Overview' && (
            <div>
              <Stack direction="row" spacing={2}>
                {fields?.map((field, index) => (
                  <Card
                    key={index}
                    sx={{
                      width: 150,
                      height: 150,
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}
                  >
                    <CardContent>
                      <Typography variant="h5" gutterBottom>
                        {t(field?.primaryText)}
                      </Typography>
                      <AvatarWrapper src={field?.itemAvatar} />
                      <Typography variant="subtitle2">
                        {t('Available: ')} {field?.available}
                      </Typography>
                      <Typography variant="subtitle2">
                        {t('Used: ')} {field?.used}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </div>
          )}

          {title === 'Leave Requests' && (
            <Card>
              <CardHeader
                action={<Button variant="contained">Apply for Leave</Button>}
              />
              {/* <Divider /> */}
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>{t('Leave')}</TableCell>
                      <TableCell>{t('Duration')}</TableCell>
                      <TableCell>{t('Status')}</TableCell>
                      <TableCell align="right">{t('Actions')}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {leaves?.map((leave) => (
                      <TableRow key={leave.id} hover>
                        <TableCell>{leave.leave}</TableCell>
                        <TableCell>{leave.duration}</TableCell>
                        <TableCell>{leave.status}</TableCell>
                        {/* <TableCell>
                          {format(log.date, 'dd MMMM, yyyy - h:mm:ss a')}
                        </TableCell> */}
                        <TableCell align="right">
                          <Button variant="outlined">Cancel</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Box p={2}>
                <TablePagination
                  component="div"
                  count={2}
                  page={page}
                  onPageChange={handleChangePage}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />
              </Box>
            </Card>
          )}
        </Grid>
      )}

      {title === 'Upcoming Leaves & Holidays' && (
        <Grid item xs={4}>
          <Box pb={2}>
            <Typography variant="h3">{t(title)}</Typography>
            <Typography variant="subtitle2">{t(subtitle)}</Typography>
          </Box>
          <Card>
            <CardContent>
              <Grid item xs={12}>
                <TabsWrapper
                  onChange={handleTabsChange}
                  value={currentTab}
                  variant="scrollable"
                  scrollButtons="auto"
                  textColor="primary"
                  indicatorColor="primary"
                >
                  {tabs.map((tab) => (
                    <Tab key={tab.value} label={tab.label} value={tab.value} />
                  ))}
                </TabsWrapper>
              </Grid>
              <Grid item xs={12}>
                {currentTab === 'all' && (
                  <AllTab leave_holidays={leave_holidays} />
                )}
                {currentTab === 'leaves' && <>Leaves...</>}
                {currentTab === 'holidays' && <>Holidays...</>}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      )}
    </>
  );
};

const AllTab = ({ leave_holidays }) => {
  return (
    <TableContainer>
      <Table>
        <TableBody>
          {leave_holidays?.map(({ text, id }) => (
            <TableRow key={id} hover>
              <TableCell>
                <CalendarTodayTwoTone />
              </TableCell>
              <TableCell>{text}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
