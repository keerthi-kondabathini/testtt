import { KeyboardArrowDownRounded } from '@mui/icons-material';
import {
  Button,
  Card,
  CardContent,
  Checkbox,
  Grid,
  IconButton,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  styled
} from '@mui/material';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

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
    title: 'Roles & Permissions Management',
    subtitle: '',
    departments: ['Department 1', 'Department 2', 'Department 3'],
    modules: [
      {
        id: 1,
        module: 'Inventory Management',
        view: false,
        create: true,
        approve: false
      },
      {
        id: 2,
        module: 'Manufacturing',
        view: true,
        create: false,
        approve: false
      },
      {
        id: 3,
        module: 'Facilities Management',
        view: true,
        create: true,
        approve: false
      }
    ]
  }
];

const RolesPermissionTab = () => {
  const { t } = useTranslation();
  const [currentTab, setCurrentTab] = useState('all');

  const tabs = [
    { value: 'all', label: t('All') },
    { value: 'leaves', label: t('Leaves') },
    { value: 'holidays', label: t('Holidays') }
  ];

  const handleTabsChange = (_event, value) => {
    setCurrentTab(value);
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Grid container spacing={3}>
              <Grid item xs={2}>
                <TabsWrapper
                  onChange={handleTabsChange}
                  value={currentTab}
                  orientation="vertical"
                >
                  {tabs?.map((tab) => (
                    <Tab key={tab.value} label={tab.label} value={tab.value} />
                  ))}
                </TabsWrapper>
              </Grid>
              <Grid item xs={10}>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>{t('Module')}</TableCell>
                        <TableCell>{t('View')}</TableCell>
                        <TableCell>{t('Create')}</TableCell>
                        <TableCell>{t('Approve')}</TableCell>
                        <TableCell align="right">{t('')}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {sections[0]?.modules?.map(
                        ({ id, module, view, create, approve }) => (
                          <TableRow key={id} hover>
                            <TableCell>{module}</TableCell>
                            <TableCell>
                              <Checkbox checked={view} />
                            </TableCell>
                            <TableCell>
                              <Checkbox checked={create} />
                            </TableCell>
                            <TableCell>
                              <Checkbox checked={approve} />
                            </TableCell>
                            <TableCell align="right">
                              <IconButton>
                                <KeyboardArrowDownRounded />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        )
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default RolesPermissionTab;
