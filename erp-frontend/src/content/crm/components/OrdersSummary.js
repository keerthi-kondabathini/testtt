import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import React from 'react';


//Icons
import AddIcon from '@mui/icons-material/Add';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const OrdersSummary = () => {
  return (
    <Grid>
            <Card sx={{ p: 1, width: 350 }} variant='outlined'>
                <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                        <Box display={'flex'} justifyContent={'flex-start'} alignItems={'center'}>
                            <KeyboardArrowUpIcon fontSize='small' />
                            <Typography>Orders Summary</Typography>
                        </Box>
                        <AddIcon color='primary' fontSize='small' />
                    </Box>

                    <Box>
                        <Card variant="outlined" sx={{ padding: 2, marginBottom: 1 }}>
                            <Box display="flex" justifyContent="flex-start" alignItems="flex-start" flexDirection={'column'} mb={1}>
                                <Typography variant="subtitle1">Orders</Typography>
                            </Box>
                            <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} flexDirection={'row'} gap={.5} mb={1}>
                                <Typography variant="body2" color="text.secondary">
                                    Sales Order #
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Quantity: __
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    $400
                                </Typography>
                            </Box>

                            <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} flexDirection={'row'} gap={.5} mb={1}>
                                <Typography variant="body2" color="text.secondary">
                                    Product Name
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Quantity: __
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    $400
                                </Typography>
                            </Box>
                            
                            <Box display={'flex'} justifyContent={'flex-start'} alignItems={'center'} flexDirection={'row'} gap={.5} mb={1}>
                                <Typography variant="body2" color="text.secondary">
                                    Total Amount: __
                                </Typography>
                            </Box>

                            <Box display={'flex'} justifyContent={'flex-start'} alignItems={'center'} flexDirection={'row'} gap={.5} mb={1}>
                                <Typography variant="body2" color="text.secondary">
                                    Due Date: 05/09/2024
                                </Typography>
                            </Box>

                            <Box display={'flex'} justifyContent={'flex-start'} alignItems={'center'} flexDirection={'row'} gap={.5} mb={1}>
                                <Typography variant="body2" color="text.secondary">
                                    Status: Pending
                                </Typography>
                            </Box>

                            <Box display={'flex'} justifyContent={'flex-end'} alignItems={'center'} flexDirection={'row'} gap={.5}>
                                <Typography variant="body2" color="primary">
                                    View Details
                                </Typography>
                            </Box>
                        </Card>
                    </Box>
                </CardContent>
            </Card>
        </Grid>
  )
}

export default OrdersSummary;