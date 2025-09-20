import React, { useState } from 'react';
import {
  Box,
  Grid,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  TextField
} from '@mui/material';

const ContributionGraph = () => {
  const [selectedOperator, setSelectedOperator] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedWeek, setSelectedWeek] = useState('');

  const hours = Array.from({ length: 9 }, (_, i) => `${i + 9}:00`);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const graphData = [
    [0, 1, 1, 0, 0, 0, 1, 1, 1],
    [1, 0, 1, 1, 0, 1, 0, 0, 1],
    [0, 1, 0, 0, 0, 1, 1, 0, 0],
    [1, 0, 0, 1, 1, 0, 1, 1, 1],
    [0, 0, 1, 0, 1, 0, 0, 1, 1],
    [1, 1, 0, 1, 0, 1, 0, 0, 0],
    [0, 1, 1, 0, 0, 1, 1, 0, 0]
  ];

  const handleOperatorChange = (event) => {
    setSelectedOperator(event.target.value);
  };

  const handleMonthChange = (event) => {
    setSelectedMonth(event.target.value);
  };

  const handleWeekChange = (event) => {
    setSelectedWeek(event.target.value);
  };

  return (
    <Box sx={{ padding: 2, background: '#fff', maxWidth: 600 }}>
      <Grid container spacing={2} sx={{ marginBottom: 2 }}>
        <Grid item xs={4}>
          <FormControl fullWidth>
            <InputLabel>Operator</InputLabel>
            <Select
              size="small"
              value={selectedOperator}
              onChange={handleOperatorChange}
            >
              <MenuItem value="operator1">Operator 1</MenuItem>
              <MenuItem value="operator2">Operator 2</MenuItem>
              <MenuItem value="operator3">Operator 3</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={4}>
          <TextField
            size="small"
            fullWidth
            label="Month"
            type="month"
            value={selectedMonth}
            onChange={handleMonthChange}
          />
        </Grid>
        <Grid item xs={4}>
          <FormControl fullWidth>
            <InputLabel>Week</InputLabel>
            <Select
              size="small"
              value={selectedWeek}
              onChange={handleWeekChange}
            >
              <MenuItem value="week1">Week 1</MenuItem>
              <MenuItem value="week2">Week 2</MenuItem>
              <MenuItem value="week3">Week 3</MenuItem>
              <MenuItem value="week4">Week 4</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      <Grid container>
        <Grid item xs={1}></Grid>
        {hours.map((hour) => (
          <Grid
            item
            xs={1}
            key={hour}
            sx={{ textAlign: 'center', fontWeight: 'bold', margin: '0 4px' }}
          >
            {hour}
          </Grid>
        ))}
      </Grid>

      {graphData.map((row, rowIndex) => (
        <Grid container key={rowIndex} sx={{ marginBottom: 1 }}>
          <Grid item xs={1} sx={{ textAlign: 'center', fontWeight: 'bold' }}>
            {days[rowIndex]}
          </Grid>
          {row?.map((cell, cellIndex) => (
            <Grid
              item
              xs={1}
              key={cellIndex}
              sx={{
                height: 20,
                width: 20,
                backgroundColor: cell ? 'orange' : 'lightgrey',
                margin: '0 4px',
                borderRadius: '4px'
              }}
            ></Grid>
          ))}
        </Grid>
      ))}
    </Box>
  );
};

export default ContributionGraph;
