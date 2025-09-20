import { Box, Button, Card, Divider, Grid, IconButton, Stack, Typography } from "@mui/material";
import PhotoFilterOutlinedIcon from '@mui/icons-material/PhotoFilterOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import ThumbUpOffAltOutlinedIcon from '@mui/icons-material/ThumbUpOffAltOutlined';
import ThumbDownOffAltOutlinedIcon from '@mui/icons-material/ThumbDownOffAltOutlined';
import QuestionCard from "./QuestionCard";
import NumberedAccordion from "./NumberedAccordion";

const Highlights = () => {
    return (
        <Grid display={'flex'} flexDirection={'row'} justifyContent={'flex-start'} alignItems={'center'} width={'100%'}>
            <Box width={'40%'}>
                <Card sx={{ borderRadius: '15px', padding: 2 }} >
                    <Stack direction={'row'} alignItems={'center'} gap={1} marginBottom={2}>
                        <IconButton sx={{ backgroundColor: '#d8f0ff', borderRadius: '50%' }}>
                            <PhotoFilterOutlinedIcon fontSize="small" />
                        </IconButton>
                        <Typography fontSize={18}>
                            Create With AI
                        </Typography>
                    </Stack>

                    <Divider />

                    <Stack direction={'column'} marginTop={2} gap={.5}>
                        <Typography fontSize={14}>
                            I want to...
                        </Typography>
                        <Card variant="outlined" sx={{ padding: 1 }}>
                            <Typography>
                                Understand reasons for drop-occ in the signup flow for an investing platform called Coiuvest.
                            </Typography>
                        </Card>
                    </Stack>

                    <Stack direction={'row'} alignItems={'center'} gap={1} marginTop={1}>
                        <Button sx={{ backgroundColor: '#ffe186' }} disabled startIcon={<AutoAwesomeOutlinedIcon fontSize="small" />}>
                            Generate
                        </Button>
                        <Typography gap={.5} display={'flex'} flexDirection={'row'} justifyContent={'flex-start'} alignItems={'center'}>
                            <HelpOutlineOutlinedIcon fontSize="small" /> Tips
                        </Typography>
                    </Stack>

                    <Stack direction={'column'} gap={2} marginTop={4}>
                        <Typography fontSize={16}>
                            Choose a study draft
                        </Typography>

                        <Card
                            sx={{
                                display: 'flex',
                                justifyContent: 'flex-start',
                                alignItems: 'center',
                                flexDirection: 'row',
                                padding: 2,
                                gap: 2
                            }}
                            variant="outlined"
                        >
                            <IconButton sx={{ backgroundColor: '#e8bf47', borderRadius: '10px' }}>
                                <PhotoFilterOutlinedIcon fontSize="small" />
                            </IconButton>
                            <Stack direction={'column'}>
                                <Typography>
                                    Survey: Measure Customer Effort
                                </Typography>

                                <Typography fontSize={14} color='text.secondary'>
                                    Ask users how easy or difficult it is to sign up
                                </Typography>
                            </Stack>
                        </Card>

                        <Card
                            sx={{
                                display: 'flex',
                                justifyContent: 'flex-start',
                                alignItems: 'center',
                                flexDirection: 'row',
                                padding: 2,
                                gap: 2
                            }}
                            variant="outlined"
                        >
                            <IconButton sx={{ backgroundColor: '#e84c47', borderRadius: '10px' }}>
                                <PhotoFilterOutlinedIcon fontSize="small" />
                            </IconButton>
                            <Stack direction={'column'}>
                                <Typography>
                                    Replay: Capture User Sign-up Process
                                </Typography>

                                <Typography fontSize={14} color='text.secondary'>
                                    See how user complete each stpes and witness drop-off
                                </Typography>
                            </Stack>
                        </Card>

                        <Card
                            sx={{
                                display: 'flex',
                                justifyContent: 'flex-start',
                                alignItems: 'center',
                                flexDirection: 'row',
                                padding: 2,
                                gap: 2
                            }}
                            variant="outlined"
                        >
                            <IconButton sx={{ backgroundColor: '#cb376b', borderRadius: '10px' }}>
                                <PhotoFilterOutlinedIcon fontSize="small" />
                            </IconButton>
                            <Stack direction={'column'}>
                                <Typography>
                                    Feedback: Collect Ongoing Insights
                                </Typography>

                                <Typography fontSize={14} color='text.secondary'>
                                    Collect passive user feedback throughout the sign-up process.
                                </Typography>
                            </Stack>
                        </Card>
                    </Stack>

                    <Stack marginTop={3}>
                        <Button sx={{ fontSize: 16, backgroundColor: '#f3d75f', color: 'black' }} >
                            Continue
                        </Button>
                    </Stack>

                </Card>
            </Box>
            <Box width={'60%'} display={'flex'} justifyContent={'center'} alignItems={'center'}>
                <Stack direction={'column'} padding={2} gap={2}>
                    <Typography>
                        Measure Customer Effort
                    </Typography>
                    <QuestionCard
                        question="How easy or difficult was the sign-up process for Coinvest?"
                        answers={['Difficult', 'Neutral', 'Easy']}
                    />
                </Stack>

                <Stack direction={'column'} padding={2} gap={2}>
                    <Stack direction={'row'} justifyContent={'flex-end'} alignItems={'center'} gap={1}>
                        <ThumbUpOffAltOutlinedIcon fontSize="small" />
                        <ThumbDownOffAltOutlinedIcon fontSize="small" />
                    </Stack>
                    <NumberedAccordion/>
                </Stack>
            </Box>
        </Grid>

    )
}

export default Highlights;