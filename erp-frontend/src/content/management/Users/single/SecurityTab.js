/* eslint-disable react/prop-types */
import { VisibilityOffOutlined, VisibilityOutlined } from '@mui/icons-material';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import DoneTwoToneIcon from '@mui/icons-material/DoneTwoTone';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardHeader,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
  styled,
  useTheme
} from '@mui/material';
import { format, subDays, subHours, subWeeks } from 'date-fns';
import { ca } from 'date-fns/locale';
import { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { requestApi } from 'src/mocks/request';

const ButtonError = styled(Button)(
  ({ theme }) => `
     background: ${theme.colors.error.main};
     color: ${theme.palette.error.contrastText};

     &:hover {
        background: ${theme.colors.error.dark};
     }
    `
);

const AvatarSuccess = styled(Avatar)(
  ({ theme }) => `
    background: ${theme.colors.success.light};
    width: ${theme.spacing(5)};
    height: ${theme.spacing(5)};
`
);

const AvatarWrapper = styled(Avatar)(
  ({ theme }) => `
    width: ${theme.spacing(5)};
    height: ${theme.spacing(5)};
`
);

const sections = [
  {
    title: 'Social Accounts',
    subtitle: 'Manage connected social accounts options',
    fields: [
      {
        itemAvatar: '/static/images/logo/google.svg',
        primaryText: 'Google',
        secondaryText: 'A Google account hasn’t been yet added to your account',
        actionButtonText: 'Connect'
      },
      {
        itemAvatar: '',
        primaryText: 'Facebook',
        secondaryText: 'Your Facebook account has been successfully connected',
        actionButtonText: 'Revoke'
      },
      {
        itemAvatar: '',
        primaryText: 'Twitter',
        secondaryText: 'Your Twitter account was last synchronized 6 days ago',
        actionButtonText: 'Revoke'
      }
    ]
  },
  {
    title: 'Security',
    subtitle: 'Change your security preferences below',
    fields: [
      {
        primaryText: 'Change Password',
        secondaryText:
          "Let's keep your account secure! Change your password easily.",
        actionButtonText: 'Change password'
      },
      {
        primaryText: 'Two Factor Authentication',
        secondaryText:
          'Ready to supercharge your security? Two Factor Authentication is just a few clicks away!',
        actionButtonText: 'Setup 2FA'
      }
    ]
  },
  {
    title: 'Activity Log',
    subtitle: '',
    logs: [
      {
        id: 1,
        browser: ' Safari/537.36',
        ipaddress: '3.70.73.142',
        location: 'United States',
        date: subDays(new Date(), 2).getTime()
      },
      {
        id: 2,
        browser: 'Chrome/36.0.1985.67',
        ipaddress: '138.13.136.179',
        location: 'China',
        date: subDays(new Date(), 6).getTime()
      },
      {
        id: 3,
        browser: 'Googlebot/2.1',
        ipaddress: '119.229.170.253',
        location: 'China',
        date: subHours(new Date(), 15).getTime()
      },
      {
        id: 4,
        browser: 'AppleWebKit/535.1',
        ipaddress: '206.8.99.49',
        location: 'Philippines',
        date: subDays(new Date(), 4).getTime()
      },
      {
        id: 5,
        browser: 'Mozilla/5.0',
        ipaddress: '235.40.59.85',
        location: 'China',
        date: subWeeks(new Date(), 3).getTime()
      }
    ]
  }
];

function SecurityTab() {
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // For password visibility toggle

  // Function to handle opening/closing the password change dialog
  const handleShowChangePassword = () => {
    setShowChangePassword(!showChangePassword);
  };

  // Function to handle canceling password change (clears fields and closes dialog)
  const handlePasswordChangeCancel = () => {
    setShowChangePassword(false);
    setOldPassword('');
    setNewPassword('');
  };

  // Function to handle toggling password visibility
  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Functions to handle changes in password fields (replace with your actual logic on submit)
  const handleOldPasswordChange = (event) => {
    setOldPassword(event.target.value);
  };

  const handleNewPasswordChange = (event) => {
    setNewPassword(event.target.value);
  };

  const handlePasswordChangeSubmit = async () => {
    try {
      const endPoint = 'user';
      const data = {
        oldPassword,
        newPassword
      };
      const response = await requestApi.updatePassword({ endPoint, data });
      if (response.status === 'SUCCESS') {
        handlePasswordChangeCancel();
      }
    } catch (error) {
      console.error('Error saving user data:', error);
    }
    // console.log('password change');
  };

  return (
    <Grid container spacing={3}>
      {sections?.map((section, index) => (
        <SecuritySection
          key={index}
          title={section?.title}
          subtitle={section?.subtitle}
          fields={section?.fields}
          logs={section?.logs}
          handleShowChangePassword={handleShowChangePassword}
        />
      ))}

      <ChangePasswordDialog
        open={showChangePassword}
        oldPassword={oldPassword}
        newPassword={newPassword}
        showPassword={showPassword}
        handleOldPasswordChange={handleOldPasswordChange}
        handleNewPasswordChange={handleNewPasswordChange}
        handleTogglePasswordVisibility={handleTogglePasswordVisibility}
        handlePasswordChangeCancel={handlePasswordChangeCancel}
        handlePasswordChangeSubmit={handlePasswordChangeSubmit}
      />
    </Grid>
  );
}

export default SecurityTab;

const SecuritySection = ({
  title,
  subtitle,
  fields,
  logs,
  handleShowChangePassword
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [page, setPage] = useState(2);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (_event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Grid item xs={12}>
      <Box pb={2}>
        <Typography variant="h3">{t(title)}</Typography>
        <Typography variant="subtitle2">{t(subtitle)}</Typography>
      </Box>
      {title === 'Social Accounts' && (
        <Card>
          <List>
            {fields?.map((field, index) => (
              <Fragment key={index}>
                <ListItem sx={{ p: 3 }}>
                  <ListItemAvatar sx={{ pr: 2 }}>
                    {field?.actionButtonText === 'Revoke' ? (
                      <AvatarSuccess>
                        <DoneTwoToneIcon />
                      </AvatarSuccess>
                    ) : (
                      <AvatarWrapper src={field?.itemAvatar} />
                    )}
                  </ListItemAvatar>
                  <ListItemText
                    primaryTypographyProps={{
                      variant: 'h5',
                      gutterBottom: true
                    }}
                    secondaryTypographyProps={{
                      variant: 'subtitle2',
                      lineHeight: 1
                    }}
                    primary={t(field?.primaryText)}
                    secondary={t(field?.secondaryText)}
                  />
                  {field?.actionButtonText === 'Revoke' ? (
                    <ButtonError size="large" variant="contained">
                      {t(field?.actionButtonText)}
                    </ButtonError>
                  ) : (
                    <Button color="secondary" size="large" variant="contained">
                      {t(field?.actionButtonText)}
                    </Button>
                  )}
                </ListItem>
              </Fragment>
            ))}
          </List>
        </Card>
      )}
      {title === 'Security' && (
        <Card>
          <List>
            {fields?.map((field, index) => (
              <Fragment key={index}>
                <ListItem sx={{ p: 3 }}>
                  <ListItemText
                    primaryTypographyProps={{
                      variant: 'h5',
                      gutterBottom: true
                    }}
                    secondaryTypographyProps={{
                      variant: 'subtitle2',
                      lineHeight: 1
                    }}
                    primary={t(field?.primaryText)}
                    secondary={t(field?.secondaryText)}
                  />
                  <Button
                    size="large"
                    variant="outlined"
                    onClick={handleShowChangePassword}
                  >
                    {t(field?.actionButtonText)}
                  </Button>
                </ListItem>
              </Fragment>
            ))}
          </List>
        </Card>
      )}

      {title === 'Activity Log' && (
        <Card>
          <CardHeader
            subheaderTypographyProps={{}}
            titleTypographyProps={{}}
            title={t('Access Logs')}
            subheader={t('Recent sign in activity logs')}
          />
          <Divider />
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>{t('Browser')}</TableCell>
                  <TableCell>{t('IP Address')}</TableCell>
                  <TableCell>{t('Location')}</TableCell>
                  <TableCell>{t('Date/Time')}</TableCell>
                  <TableCell align="right">{t('Actions')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {logs?.map((log) => (
                  <TableRow key={log.id} hover>
                    <TableCell>{log.browser}</TableCell>
                    <TableCell>{log.ipaddress}</TableCell>
                    <TableCell>{log.location}</TableCell>
                    <TableCell>
                      {format(log.date, 'dd MMMM, yyyy - h:mm:ss a')}
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip placement="top" title={t('Delete')} arrow>
                        <IconButton
                          sx={{
                            '&:hover': {
                              background: theme.colors.error.lighter
                            },
                            color: theme.palette.error.main
                          }}
                          color="inherit"
                          size="small"
                        >
                          <DeleteTwoToneIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box p={2}>
            <TablePagination
              component="div"
              count={100}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </Box>
        </Card>
      )}
    </Grid>
  );
};

const ChangePasswordDialog = ({
  open,
  oldPassword,
  newPassword,
  showPassword,
  handleOldPasswordChange,
  handleNewPasswordChange,
  handleTogglePasswordVisibility,
  handlePasswordChangeCancel,
  handlePasswordChangeSubmit
}) => {
  const { t } = useTranslation();
  return (
    <Dialog open={open} onClose={handlePasswordChangeCancel}>
      <DialogTitle>{t('Change Password')}</DialogTitle>
      <DialogContent>
        <DialogContentText>
          {t(
            'To change your password, please enter your current password and your new password.'
          )}
        </DialogContentText>
        <TextField
          autoFocus
          margin="dense"
          label={t('Old Password')}
          type={showPassword ? 'text' : 'password'}
          value={oldPassword}
          onChange={handleOldPasswordChange}
          fullWidth
          required
          error={!!oldPassword.length && oldPassword.length < 4} // Basic validation for password length
          helperText={
            !!oldPassword.length && oldPassword.length < 4
              ? t('Password must be at least 4 characters long')
              : ''
          }
          InputProps={{
            endAdornment: (
              <IconButton onClick={handleTogglePasswordVisibility}>
                {showPassword ? (
                  <VisibilityOutlined />
                ) : (
                  <VisibilityOffOutlined />
                )}
              </IconButton>
            )
          }}
        />
        <TextField
          margin="dense"
          label={t('New Password')}
          type={showPassword ? 'text' : 'password'}
          value={newPassword}
          onChange={handleNewPasswordChange}
          fullWidth
          required
          error={!!newPassword.length && newPassword.length < 4} // Basic validation for password length
          helperText={
            !!newPassword.length && newPassword.length < 4
              ? t('Password must be at least 4 characters long')
              : ''
          }
          InputProps={{
            endAdornment: (
              <IconButton onClick={handleTogglePasswordVisibility}>
                {showPassword ? (
                  <VisibilityOutlined />
                ) : (
                  <VisibilityOffOutlined />
                )}
              </IconButton>
            )
          }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handlePasswordChangeCancel}>{t('Cancel')}</Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handlePasswordChangeSubmit}
          disabled={!oldPassword || !newPassword}
        >
          {t('Change Password')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
