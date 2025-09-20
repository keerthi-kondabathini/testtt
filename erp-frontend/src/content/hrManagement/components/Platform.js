import { Avatar, Box, Card, DialogContent, Grid, Typography, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

function App() {
  let { t } = useTranslation();
  const theme = useTheme();
  
  return (
    <DialogContent dividers sx={{ p: 2 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              p: 2.5,
              background: 'linear-gradient(135deg, #434343 6.56%, #000000 93.57%)',
            }}
          >
            <Box
              pb={2}
              display="flex"
              alignItems="center"
              justifyContent="space-between"
            >
              <Box>
                <Typography
                  gutterBottom
                  component="div"
                  variant="h5"
                  sx={{
                    color: "white"
                  }}
                >
                  {t('Employee')}
                </Typography>
              </Box>
              <Avatar
                variant="rounded"
                sx={{
                  width: `${theme.spacing(7)}`,
                  height: `${theme.spacing(7)}`,
                  backgroundColor: `white`,
                  color: `#57ca22`
                }}
              >
                <AddCircleOutlineIcon />
              </Avatar>
            </Box>
            <Box display="flex" alignItems="center">
              <Typography
                variant="subtitle2"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  pr: 0.5,
                }}
              >
              </Typography>
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  p: 2.5,
                  color: "#223354",
                  background: `linear-gradient(-20deg, #2b5876 0%, #4e4376 100%)`
                }}
              >
                <Box
                  pb={2}
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Box>
                    <Typography
                      gutterBottom
                      component="div"
                      variant="h5"
                      sx={{
                        color: `white`
                      }}
                    >
                      {t('Department')}
                    </Typography>
                  </Box>
                  <Avatar
                    variant="rounded"
                    sx={{
                      width: `${theme.spacing(7)}`,
                      height: `${theme.spacing(7)}`,
                      background: `white`,
                      color: `#FFA319`
                    }}
                  >
                    <AddCircleOutlineIcon />
                  </Avatar>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  p: 2.5,
                  color: "#223354",
                  background: `linear-gradient(to bottom, #00b09c, #96c95d)`
                }}
              >
                <Box
                  pb={2}
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Box>
                    <Typography
                      gutterBottom
                      component="div"
                      variant="h5"
                      sx={{
                        color: "white"
                      }}
                    >
                      {t("Shiva")}
                    </Typography>
                  </Box>
                  <Avatar
                    variant="rounded"
                    sx={{
                      width: `${theme.spacing(7)}`,
                      height: `${theme.spacing(7)}`,
                      background: `white`,
                      color: `#FFA319`
                    }}
                  >
                    <AddCircleOutlineIcon />
                  </Avatar>
                </Box>
              </Card>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              p: 2.5,
              color: "#223354",
              background: `linear-gradient(to bottom, #4d3664, #bab5f6)`
            }}
          >
            <Box
              pb={2}
              display="flex"
              alignItems="center"
              justifyContent="space-between"
            >
              <Box>
                <Typography
                  gutterBottom
                  component="div"
                  variant="h5"
                  sx={{
                    color: "white"
                  }}
                >
                  {t("Shiva")}
                </Typography>
              </Box>
              <Avatar
                variant="rounded"
                sx={{
                  width: `${theme.spacing(7)}`,
                  height: `${theme.spacing(7)}`,
                  background: `white`,
                  color: `#FFA319`
                }}
              >
                <AddCircleOutlineIcon />
              </Avatar>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </DialogContent>
  );
}

export default App;
