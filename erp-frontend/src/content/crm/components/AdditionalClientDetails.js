import React from 'react';
import { Box, Button, Card, CardContent, Grid, Stack, Typography } from '@mui/material';

//Icons
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const AdditionalClientDetails = () => {
    return (
        <Grid>
            <Card sx={{ p: 1, width: 350 }} variant='outlined'>
                <CardContent>
                    <Box mb={1}>
                        <Typography>
                            Client Details
                        </Typography>
                    </Box>
                    <Box mb={2}>
                        <Card variant="outlined" sx={{ padding: 2 }}>

                            <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                                <Typography variant="subtitle1">Purchase History</Typography>
                                <Typography variant="subtitle1" display={'flex'} justifyContent={'center'} alignItems={'center'} color={'primary'} gap={1}>
                                    <AddIcon color='primary' fontSize='small' />Add
                                </Typography>

                            </Box>
                            <Stack direction={'row'} justifyContent={'space-between'}>
                                <Typography variant="body2">Laptop</Typography>
                                <Typography variant="body2">Quantity: 2</Typography>
                                <Typography color={'primary'} fontSize={14}>
                                    Edit
                                </Typography>
                            </Stack>
                        </Card>
                    </Box>

                    {/* Assignee and  Client Type: Dropdown Select Options */}
                    <Box display="flex" mb={2} justifyContent={'space-between'}>

                        <Box display={'flex'} flexDirection={'column'} justifyContent={'flex-start'} alignItems={'flex-start'} gap={.5}>
                            <Typography variant="body2" color="text.secondary">
                                Assignee
                            </Typography>
                            <Typography color={'primary'} fontSize={14} alignItems={'center'} justifyContent={'center'} display={'flex'}>
                                John Doe
                                <KeyboardArrowDownIcon />
                            </Typography>
                        </Box>
                        <Box display={'flex'} flexDirection={'column'} justifyContent={'flex-end'} alignItems={'flex-end'} gap={.5}>
                            <Typography variant="body2" color="text.secondary">
                                Client Type
                            </Typography>
                            <Typography color={'primary'} fontSize={14} alignItems={'center'} justifyContent={'center'} display={'flex'}>
                                Regular
                                <KeyboardArrowDownIcon />
                            </Typography>
                        </Box>
                    </Box>

                    {/* Closure Probability and Destination Value */}
                    <Box display="flex" justifyContent="space-between" mb={2}>
                        <Box display={'flex'} flexDirection={'column'} justifyContent={'flex-start'} alignItems={'flex-start'} gap={.5}>
                            <Typography variant="body2" color="text.secondary">
                                Life Time Value
                            </Typography>
                            <Typography color={'primary'} fontSize={14} alignItems={'center'} justifyContent={'center'} display={'flex'}>
                                High
                                <KeyboardArrowDownIcon />
                            </Typography>
                        </Box>
                        <Box display={'flex'} flexDirection={'column'} justifyContent={'flex-end'} alignItems={'flex-end'} gap={.5}>
                            <Typography variant="body2" color="text.secondary">
                                Total Purchase
                            </Typography>
                            <Typography variant="body2" color="text.secondary" fontSize={14} alignItems={'center'} justifyContent={'center'} display={'flex'} gap={.5}>
                                $ 400
                                <EditIcon color='primary' fontSize='10' />
                            </Typography>
                        </Box>
                    </Box>

                    {/* Lead Source and Lead Score */}

                    <Box display="flex" justifyContent="space-between" mb={2}>
                        <Box display={'flex'} flexDirection={'column'} justifyContent={'flex-start'} alignItems={'flex-start'} gap={.5}>
                            <Typography variant="body2" color="text.secondary">
                                Lead Source
                            </Typography>
                            <Typography variant="body2" color="text.secondary" fontSize={14} alignItems={'center'} justifyContent={'center'} display={'flex'} gap={.5}>
                                Website
                                <EditIcon color='primary' fontSize='10' />
                            </Typography>
                        </Box>
                        <Box display={'flex'} flexDirection={'column'} justifyContent={'flex-end'} alignItems={'flex-end'} gap={.5}>
                            <Typography variant="body2" color="text.secondary">
                                Client Score
                            </Typography>
                            <Typography variant="body2" color="text.secondary" fontSize={14} alignItems={'center'} justifyContent={'center'} display={'flex'} gap={.5}>
                                5
                                <EditIcon color='primary' fontSize='10' />
                            </Typography>
                        </Box>
                    </Box>
                </CardContent>
            </Card>
        </Grid>
    )
}

export default AdditionalClientDetails;