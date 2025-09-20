import React from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography, Box, Stack } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const questions = [
    { number: 1, question: 'How easy or difficult was the sign-up process for Coinvest?', text: 'Multple Choice Single-Select' },
    { number: 2, question: 'What prevented you from completing the sign-up?', text: 'Open Text' },
    { number: 3, question: 'What improvements could we make to make sign-up easier?', text: 'Open Text' }
];

const NumberedAccordion = () => {
    return (
        <Box>

            <Accordion>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    sx={{ display: 'flex', alignItems: 'center' }}
                >
                    <Typography>Questions</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    {questions.map((item) => (
                        <Stack key={item.number} direction={'row'} justifyContent={'flex-start'} alignItems={'center'} marginBottom={1}>
                            <Box
                                sx={{
                                    width: 20,
                                    height: 20,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: '50%',
                                    backgroundColor: '#e2e2e2',
                                    color: 'black',
                                    mr: 2
                                }}
                            >
                                {item.number}
                            </Box>
                            <Stack direction={'column'} gap={.5}>
                                <Typography>
                                    {item.question}
                                </Typography>
                                <Typography fontSize={12} color='text.secondary'>
                                    {item.text}
                                </Typography>
                            </Stack>
                        </Stack>
                    ))}
                </AccordionDetails>
            </Accordion>
        </Box>
    );
};

export default NumberedAccordion;
