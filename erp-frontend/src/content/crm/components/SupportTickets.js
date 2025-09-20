import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import React from 'react';

//Icons
import AddIcon from '@mui/icons-material/Add';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import Pill from './Pill';

const SupportTickets = () => {
  return (
    <Grid>
            <Card sx={{ p: 1, width: 350 }} variant='outlined'>
                <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                        <Box display={'flex'} justifyContent={'flex-start'} alignItems={'center'}>
                            <KeyboardArrowUpIcon fontSize='small' />
                            <Typography>Support Ticket</Typography>
                        </Box>
                        <AddIcon color='primary' fontSize='small' />
                    </Box>

                    <Box>
                        <Card variant="outlined" sx={{ padding: 2, marginBottom: 1 }}>
                            <Box display="flex" justifyContent="flex-start" alignItems="flex-start" flexDirection={'column'} mb={1}>
                                <Typography variant="subtitle1">Title</Typography>
                                <Pill label={'Closed'} bgcolor={'#90EE90'}/>
                                <Typography variant="body2" color="text.secondary">
                                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                                </Typography>
                            </Box>
                            <Box display={'flex'} justifyContent={'flex-end'} alignItems={'center'} flexDirection={'row'} gap={.5}>
                                <Typography variant="body2" color="text.secondary">
                                    8.32 PM
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    05-06-2024
                                </Typography>
                            </Box>
                        </Card>
                    </Box>
                </CardContent>
            </Card>
        </Grid>
  )
}

export default SupportTickets;