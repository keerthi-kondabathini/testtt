import { Accordion, AccordionDetails, AccordionSummary, Box, Card, CardContent, Grid, Typography } from '@mui/material';
import React from 'react';


//Icons
import AddIcon from '@mui/icons-material/Add';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';

const CommunicationHistory = () => {
    return (
        <Grid>
            <Card sx={{ p: 1, width: 350 }} variant='outlined'>
                <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                        <Box display={'flex'} justifyContent={'flex-start'} alignItems={'center'}>
                            <KeyboardArrowUpIcon fontSize='small' />
                            <Typography>Communication History</Typography>
                        </Box>
                        <AddIcon color='primary' fontSize='small' />
                    </Box>

                    <Box>
                        <Card variant="outlined" sx={{ marginBottom: 1 }}>
                            <Accordion sx={{ width: '100%' }}>
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel1-content"
                                    id="panel1-header"
                                >
                                    <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} gap={.5}>
                                        <CallOutlinedIcon fontSize='10' color='primary' />
                                        <Typography variant="subtitle2" fontSize={12}>05/09/2024</Typography>
                                        <Typography variant="subtitle2" fontSize={12}>01:50 PM</Typography>
                                        <Typography variant="subtitle2" fontSize={12} color={'primary'}>Jane Smith</Typography>
                                    </Box>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography variant="body2" fontSize={12}>
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
                                        malesuada lacus ex, sit amet blandit leo lobortis eget.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                        </Card>
                    </Box>
                </CardContent>
            </Card>
        </Grid>
    )
}

export default CommunicationHistory;