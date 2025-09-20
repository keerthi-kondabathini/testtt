import { Avatar, Box, Button, Card, CardContent, Grid, IconButton, Stack, Typography } from '@mui/material';
import React from 'react';

//Icons
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';

const CustomDetailCard = ({ title, personName, email, phone }) => {
    return (
        <Grid width={'100%'}>
            <Card sx={{ p: 1, width: 350 }} variant="outlined">
                <CardContent>

                    <Box mb={1}>
                        <Typography>
                            {title}
                        </Typography>
                    </Box>
                    {/* Top Row: Avatar and Name */}
                    <Box display="flex" alignItems="center" mb={1}>
                        <Avatar src="https://via.placeholder.com/40" alt="Person Avatar" sx={{ mr: 2 }} />
                        <Typography variant="h6">{personName}</Typography>
                    </Box>

                    {/* Second Row: Tag and Add Button */}
                    <Box display="flex" justifyContent="flex-start" alignItems="center" mb={1} gap={.5}>
                        <Button size='small' endIcon={<EditIcon fontSize='small' />}>
                            <Typography fontSize={15} marginRight={.5}>
                                Tag
                            </Typography>
                        </Button>

                        <Button size='small' startIcon={<AddIcon fontSize='small' />}>
                            <Typography fontSize={15} marginLeft={.5}>
                                Add
                            </Typography>
                        </Button>
                    </Box>

                    {/* Third Row: Phone and Email Icons */}
                    <Box display="flex" justifyContent="flex-start" mb={1} gap={.5}>
                        <IconButton sx={{ width: 30, height: 30, padding: 1 }}>
                            <PhoneIcon fontSize='small' color='primary' />
                        </IconButton>

                        <IconButton sx={{ width: 30, height: 30, padding: 1 }}>
                            <EmailIcon color="primary" fontSize='small' />
                        </IconButton>
                    </Box>

                    {/* Fourth Row: Type */}
                    <Box mb={1} display={'flex'} flexDirection={'column'} justifyContent={'flex-start'} alignItems={'flex-start'}>
                        <Typography variant="body2" color="text.secondary">
                            Type
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Individual
                        </Typography>
                    </Box>

                    {/* Fifth Row: Email and Phone */}
                    <Box display="flex" justifyContent="space-between" mb={1} gap={2}>
                        <Stack direction={'column'} >
                            <Typography variant="body2" color="text.secondary">
                                Email
                            </Typography>
                            <Typography variant="body2" color="text.secondary" fontSize={12}>
                                {email}
                            </Typography>
                        </Stack>
                        <Stack direction={'column'}>
                            <Typography variant="body2" color="text.secondary">
                                Phone
                            </Typography>
                            <Typography variant="body2" color="text.secondary" fontSize={12}>
                                {phone}
                            </Typography>
                        </Stack>


                    </Box>

                    {/* Last Row: Edit Details Button */}
                    <Box justifyContent={'flex-start'} alignItems={'flex-start'}>
                        <Button variant="contained" startIcon={<EditIcon fontSize='small' />} size='small' color='primary'>
                            Edit Details
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Grid>
    )
}

export default CustomDetailCard;