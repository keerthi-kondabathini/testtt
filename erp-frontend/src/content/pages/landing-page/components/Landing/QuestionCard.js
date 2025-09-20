import React, { useState } from 'react';
import { Card, CardContent, FormControl, FormControlLabel, Radio, RadioGroup, Button, Typography, Box, Stack } from '@mui/material';

const QuestionCard = ({ question, answers, onNext }) => {
    const [selectedAnswer, setSelectedAnswer] = useState('');

    const handleAnswerChange = (event) => {
        setSelectedAnswer(event.target.value);
    };

    const handleNextClick = () => {
        if (selectedAnswer) {
            onNext(selectedAnswer);
        }
    };

    return (
        <Card sx={{ width: 300, mx: 'auto', border: '2px solid black' }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h6" component="div" gutterBottom>
                    {question}
                </Typography>
                <FormControl component="fieldset">
                    <RadioGroup
                        value={selectedAnswer}
                        onChange={handleAnswerChange}
                        aria-label="answers"
                    >
                        {answers.map((answer, index) => (

                            <Card
                                key={index}
                                variant="outlined"
                                sx={{
                                    padding: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    width: '100%', // Full width
                                    mb: 1 // Space between answer cards
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                    <Radio
                                        checked={selectedAnswer === answer}
                                        value={answer}
                                        onChange={handleAnswerChange}
                                        sx={{ mr: 1 }} // Margin right to space out radio from text
                                    />
                                    <Typography>{answer}</Typography>
                                </Box>
                            </Card>

                        ))}
                    </RadioGroup>
                </FormControl>
                <Stack justifyContent={'center'} alignItems={'center'}>
                    <Button
                        variant="contained"
                        sx={{ mt: 2, backgroundColor: 'black', color: 'white', width: '100px' }}
                        onClick={handleNextClick}
                    >
                        Next
                    </Button>
                </Stack>
            </CardContent>
        </Card>
    );
};

export default QuestionCard;
