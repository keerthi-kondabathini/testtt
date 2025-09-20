import {
  Box,
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TextField,
  Typography,
  useTheme
} from '@mui/material';
import { DatePicker, TimePicker } from '@mui/x-date-pickers';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  LabelError,
  TableHeadWrapper,
  TableRowDivider,
  TableWrapper
} from 'src/components/Styled';

const Operations = ({ currentItem }) => {
  const { t } = useTranslation();
  const theme = useTheme();

  const [isCreateJobCardOpen, setIsCreateJobCardOpen] = useState(false);

  const handleCreateJobCardModal = () => {
    setIsCreateJobCardOpen((prev) => !prev);
  };

  const secondTableHeaders = [
    'Operation',
    'Equipment Type',
    'Time/u',
    'Req Time',
    'Status ',
    'Progress'
  ];
  return (
    <>
      <Card>
        <Box
          px={3}
          py={2}
          display="flex"
          alignItems="center"
          justifyContent="space-between"
        >
          <Box>
            <Typography
              gutterBottom
              sx={{
                fontSize: `${theme.typography.pxToRem(16)}`
              }}
              variant="h4"
            >
              {t('Operations')}
            </Typography>
          </Box>
        </Box>
        <Divider />
        <Box px={3} pb={3}>
          <TableContainer>
            <TableWrapper>
              <TableHeadWrapper>
                <TableRow>
                  {secondTableHeaders.map((header, index) => (
                    <TableCell key={index}>{header}</TableCell>
                  ))}
                </TableRow>
              </TableHeadWrapper>
              <TableBody>
                {currentItem?.operations?.length > 0 ? (
                  currentItem?.operations?.map((item, index) => (
                    <>
                      <TableRow hover key={index}>
                        <TableCell>
                          <Box>
                            <Typography variant="h5" noWrap>
                              {item?.operation?.name}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box>
                            <Typography variant="h5" noWrap>
                              {item?.operation?.equipment_type}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <div>
                            {/* TODO: convert to hours */}
                            <Typography variant="h5" noWrap>
                              {item?.unit_time_mins} m
                            </Typography>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <Typography variant="h5" noWrap>
                              {item?.required_time_mins}
                            </Typography>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <LabelError>{t('Pending')}</LabelError>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <Button
                              variant="outlined"
                              color="primary"
                              size="small"
                              onClick={handleCreateJobCardModal}
                            >
                              Create Job Card
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRowDivider />
                    </>
                  ))
                ) : (
                  <TableRow>
                    <Typography variant="h5" noWrap>
                      No Operations
                    </Typography>
                  </TableRow>
                )}
              </TableBody>
            </TableWrapper>
          </TableContainer>
        </Box>
      </Card>

      {isCreateJobCardOpen && (
        <CreateJobCard
          open={isCreateJobCardOpen}
          handleModal={handleCreateJobCardModal}
        />
      )}
    </>
  );
};

export default Operations;

const CreateJobCard = ({ open, handleModal }) => {
  return (
    <>
      <Dialog fullWidth maxWidth={'xs'} open={open} onClose={handleModal}>
        <DialogTitle sx={{ m: 0, p: 2 }}>
          <Typography variant="h4" gutterBottom>
            Create Job Card
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={1}>
            <TextField
              select
              size="small"
              label="Select Operator"
              variant="outlined"
            ></TextField>
            <TextField
              select
              size="small"
              label="Select Production Floor"
              variant="outlined"
            ></TextField>
            <TextField
              select
              size="small"
              label="Select Line"
              variant="outlined"
            ></TextField>
            <Stack direction="row" spacing={1}>
              <DatePicker
                slots={{
                  textField: (params) => (
                    <TextField size="small" {...params} variant="outlined" />
                  )
                }}
                label="Schedule"
              />
              <TimePicker
                slots={{
                  textField: (params) => (
                    <TextField size="small" {...params} variant="outlined" />
                  )
                }}
                label="Start Time"
              />
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button size="small" onClick={handleModal} variant="outlined">
            Cancel
          </Button>
          <Button size="small" autoFocus variant="contained">
            Schedule
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
