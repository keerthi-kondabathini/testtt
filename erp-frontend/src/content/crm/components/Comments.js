import { Box, Card, CardContent, Grid, IconButton, InputAdornment, Typography } from '@mui/material';
import React from 'react';
import CustomTextField from 'src/components/CustomFields/CustomTextField';


//Icons
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import AttachFileOutlinedIcon from '@mui/icons-material/AttachFileOutlined';



const Comments = () => {
    return (
        <Grid>
            <Card sx={{ p: 1, width: 350 }} variant='outlined'>
                <CardContent>
                    <Box display="flex" justifyContent="flex-start" alignItems="center" mb={1}>
                        <Box display={'flex'} justifyContent={'flex-start'} alignItems={'center'}>
                            <Typography>Comments</Typography>
                        </Box>
                    </Box>

                    <Box>
                        <Card variant="outlined" sx={{ padding: 2, marginBottom: 1 }}>
                            <Box display="flex" justifyContent="flex-start" alignItems="flex-start" flexDirection={'column'} mb={1}>
                                <Typography variant="subtitle1" color={'primary'}>Jane Smith</Typography>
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

                    <Box>
                        <Card variant="outlined">
                            <CustomTextField 
                            placeholder='Add a cooment' 
                            size='small' 
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                      <AttachFileOutlinedIcon fontSize='small' color='primary' />
                                    </InputAdornment>
                                  ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        {/* Top-right Icon */}
                                        <IconButton>
                                            <SendOutlinedIcon fontSize='small' color='primary' />
                                        </IconButton>
                                    </InputAdornment>
                                ),
                                
                            }} />
                        </Card>
                    </Box>
                </CardContent>
            </Card>
        </Grid>
    )
}

export default Comments;