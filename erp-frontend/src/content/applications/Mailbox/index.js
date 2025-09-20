import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';

import { loginEmailAsync, isEmailUserConnected } from 'src/slices/emailSlice';

import { useParams } from 'react-router-dom';
import Results from './Results';
import Single from './Single';
import Sidebar from './Sidebar';
import { getTags } from 'src/slices/mailbox';

import MenuTwoToneIcon from '@mui/icons-material/MenuTwoTone';
import { openSidebar } from 'src/slices/mailbox';
import { emailRequestApi } from 'src/mocks/email';

import {
  Box,
  Typography,
  Card,
  Grid,
  ListItem,
  List,
  ListItemText,
  Divider,
  Button,
  ListItemAvatar,
  Avatar,
  Switch,
  CardHeader,
  Tooltip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TableContainer,
  useTheme,
  styled,
  Dialog,
  DialogTitle,
  DialogActions,
  DialogContent,
  DialogContentText,
  TextField
} from '@mui/material';
import { useTranslation } from 'react-i18next';

import { useDispatch, useSelector } from 'react-redux';
import DoneTwoToneIcon from '@mui/icons-material/DoneTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import { VisibilityOutlined, VisibilityOffOutlined } from '@mui/icons-material';
import { requestApi } from 'src/mocks/request';
import { format, subHours, subWeeks, subDays } from 'date-fns';
import { ca } from 'date-fns/locale';
import {
  selectedClientData,
  clientEmailAsync,
  selectedEmailIdData
} from 'src/slices/emailSlice';

const MainContentWrapper = styled(Box)(
  ({ theme }) => `
  flex-grow: 1;
  min-height: 100%;
  background: ${theme.colors.alpha.white[100]};
`
);

const IconButtonToggle = styled(IconButton)(
  ({ theme }) => `
  width: ${theme.spacing(6)};
  height: ${theme.spacing(6)};
`
);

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

function ApplicationsMailbox() {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [clientData, setClientData] = useState(null);
  const theme = useTheme();
  const { t } = useTranslation();
  const [isEmailUser, setIsEmailUser] = useState(false);
  const selectedEmailId = useSelector(selectedEmailIdData);

  const pageRef = useRef(null);

  const handleDrawerToggle = () => {
    dispatch(openSidebar());
  };
  const token = localStorage.getItem('EmailToken');
  useEffect(() => {
    if (token) {
      setIsEmailUser(true);
    }
  }, [token, isEmailUser]);
  // const getAllClientsEmail = async () => {
  //   try {
  //     const endPoint = 'Client';
  //     const populate = 'people company';
  //     const response = await requestApi.getData({ endPoint, populate });
  //     const { data } = response.data;
  //     setClientData(data);
  //     console.log(response.data);
  //   } catch (e) {
  //     console.log(e);
  //   }
  // };

  useEffect(() => {
    dispatch(getTags());
    dispatch(clientEmailAsync());
  }, [dispatch]);

  const handleEmailLogin = async () => {
    try {
      const response = await emailRequestApi.emailLogin();
      window.location.href = response.data;
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Helmet>
        <title>Mailbox - Applications</title>
      </Helmet>
      <Box
        className="Mui-FixedWrapper"
        sx={{
          minHeight: `calc(100vh - ${theme.header.height} )`
        }}
        display="flex"
      >
        {!isEmailUser ? (
          <>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Box p={4}>
                  <Typography variant="h3">{t('Social Accounts')}</Typography>
                  <Typography variant="subtitle2">
                    {t('Manage connected social accounts options')}
                  </Typography>
                </Box>
                <Card>
                  <List>
                    <ListItem
                      sx={{
                        p: 3
                      }}
                    >
                      <ListItemAvatar
                        sx={{
                          pr: 2
                        }}
                      >
                        <AvatarWrapper src="/static/images/logo/google.svg" />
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
                        primary={t('Google')}
                        secondary={t(
                          'A Google account hasn’t been yet added to your account'
                        )}
                      />
                      <Button
                        color="secondary"
                        size="large"
                        variant="contained"
                        onClick={handleEmailLogin}
                      >
                        {t('Connect')}
                      </Button>
                    </ListItem>
                  </List>
                </Card>
              </Grid>
            </Grid>
          </>
        ) : (
          <>
            <Sidebar containerRef={pageRef} />
            <MainContentWrapper>
              <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="stretch"
                spacing={4}
              >
                <Grid
                  item
                  xs={12}
                  sx={{
                    display: { lg: 'none', xs: 'inline-block' }
                  }}
                >
                  <Box
                    display="flex"
                    p={1}
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <IconButtonToggle
                      color="primary"
                      onClick={handleDrawerToggle}
                      size="small"
                    >
                      <MenuTwoToneIcon />
                    </IconButtonToggle>
                  </Box>
                  <Divider />
                </Grid>
                <Grid item xs={12}>
                  <Box className="Mui-FixedWrapperContent">
                    {id ? <Single /> : <Results />}
                  </Box>
                </Grid>
              </Grid>
            </MainContentWrapper>
          </>
        )}
      </Box>
    </>
  );
}

export default ApplicationsMailbox;

/*

    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Box pb={2}>
          <Typography variant="h3">{t('Social Accounts')}</Typography>
          <Typography variant="subtitle2">
            {t('Manage connected social accounts options')}
          </Typography>
        </Box>
        <Card>
          <List>
            <ListItem
              sx={{
                p: 3
              }}
            >
              <ListItemAvatar
                sx={{
                  pr: 2
                }}
              >
                <AvatarWrapper src="/static/images/logo/google.svg" />
              </ListItemAvatar>
              <ListItemText
                primaryTypographyProps={{ variant: 'h5', gutterBottom: true }}
                secondaryTypographyProps={{
                  variant: 'subtitle2',
                  lineHeight: 1
                }}
                primary={t('Google')}
                secondary={t(
                  'A Google account hasn’t been yet added to your account'
                )}
              />
              <Button color="secondary" size="large" variant="contained">
                {t('Connect')}
              </Button>
            </ListItem>
          </List>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <List>
            <ListItem
              sx={{
                p: 3
              }}
            >
              <ListItemAvatar
                sx={{
                  pr: 2
                }}
              >
                <AvatarSuccess>
                  <DoneTwoToneIcon />
                </AvatarSuccess>
              </ListItemAvatar>
              <ListItemText
                primaryTypographyProps={{ variant: 'h5', gutterBottom: true }}
                secondaryTypographyProps={{
                  variant: 'subtitle2',
                  lineHeight: 1
                }}
                primary={t('Facebook')}
                secondary={t(
                  'Your Facebook account has been successfully connected'
                )}
              />
              <ButtonError size="large" variant="contained">
                {t('Revoke access')}
              </ButtonError>
            </ListItem>
            <Divider component="li" />
            <ListItem
              sx={{
                p: 3
              }}
            >
              <ListItemAvatar
                sx={{
                  pr: 2
                }}
              >
                <AvatarSuccess>
                  <DoneTwoToneIcon />
                </AvatarSuccess>
              </ListItemAvatar>
              <ListItemText
                primaryTypographyProps={{ variant: 'h5', gutterBottom: true }}
                secondaryTypographyProps={{
                  variant: 'subtitle2',
                  lineHeight: 1
                }}
                primary={t('Twitter')}
                secondary={t(
                  'Your Twitter account was last syncronized 6 days ago'
                )}
              />
              <ButtonError size="large" variant="contained">
                {t('Revoke access')}
              </ButtonError>
            </ListItem>
          </List>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Box pb={2}>
          <Typography variant="h3">{t('Security')}</Typography>
          <Typography variant="subtitle2">
            {t('Change your security preferences below')}
          </Typography>
        </Box>
        <Card>
          <List>
            <ListItem sx={{ p: 3 }}>
              <ListItemText
                primaryTypographyProps={{ variant: 'h5', gutterBottom: true }}
                secondaryTypographyProps={{
                  variant: 'subtitle2',
                  lineHeight: 1
                }}
                primary={t('Change Password')}
                secondary={t('You can change your password here')}
              />
              <Button
                size="large"
                variant="outlined"
                onClick={handleShowChangePassword}
              >
                {t('Change password')}
              </Button>
            </ListItem>
            <Divider component="li" />
            {/* Other security settings
            </List>
            </Card>
          </Grid>

          <Dialog open={showChangePassword} onClose={handlePasswordChangeCancel}>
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

          <Grid item xs={12}>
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
                    {logs.map((log) => (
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
          </Grid>
        </Grid>



*/
