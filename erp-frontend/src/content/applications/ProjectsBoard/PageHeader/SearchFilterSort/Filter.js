import { Box, Checkbox, Grid, IconButton, Menu, MenuItem, TextField, Typography } from "@mui/material";
import FilterAltRoundedIcon from '@mui/icons-material/FilterAltRounded';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import TaskAltTwoToneIcon from '@mui/icons-material/TaskAltTwoTone';
import PersonIcon from '@mui/icons-material/PersonOutlined';
import CloseIcon from '@mui/icons-material/Close';
import { useState } from "react";

const Filter = () => {

  const [filters, setFilters] = useState([]);
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [additionalFilters, setAdditionalFilters] = useState([]);

  const filterOptions = [
    {
      key: 'due_today',
      label: 'Due Today',
      icon: <CalendarTodayOutlinedIcon color="primary" />
    },
    {
      key: 'due_next_week',
      label: 'Due Next Week',
      icon: <CalendarTodayOutlinedIcon color="primary" />
    },
    {
      key: 'completed',
      label: 'Completed',
      icon: <TaskAltTwoToneIcon color="primary" />
    },
    { key: 'my_task', label: 'My Task', icon: <PersonIcon color="primary" /> }
  ];

  const handleFilterClick = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const addAdditionalFilter = () => {
    setAdditionalFilters([...additionalFilters, { field: '', value: '' }]);
  };


  const handleAdditionalFilterChange = (index, field, value) => {
    const newFilters = [...additionalFilters];
    newFilters[index][field] = value;
    setAdditionalFilters(newFilters);
    console.log(newFilters, 'additionalFilters');
  };

  const handleFilterChange = (event) => {
    console.log(event);
    const { name, checked } = event.target;
    if (checked) {
      setFilters([...filters, name]);
    } else {
      setFilters(filters.filter((filter) => filter !== name));
    }
    console.log(filters, 'filters');
  };

  const removeAdditionalFilter = (index) => {
    const newFilters = [...additionalFilters];
    newFilters.splice(index, 1);
    setAdditionalFilters(newFilters);
  };



  return <>
    <Grid item md={6} xs={6}>
      <IconButton onClick={handleFilterClick} outline="bold">
        <FilterAltRoundedIcon color="primary" />
        <Typography variant="body2" margin={'2px'}>
          Filter
        </Typography>
      </IconButton>
    </Grid>

    {/* Menu Item */}
    <Menu
      anchorEl={filterAnchorEl}
      open={Boolean(filterAnchorEl)}
      onClose={handleFilterClose}
      PaperProps={{
        style: {
          // maxHeight: '300px',
          width: '450px',
        }
      }}
    >
      <Box>
        <Typography variant="body2">Filters for you</Typography>
      </Box>
      <Grid container>
        {filterOptions.map((option) => (
          <Grid item xs={12} md={6} key={option.key}>
            <MenuItem>
              <Checkbox name={option.key} onClick={handleFilterChange} />
              {option.icon}
              <Typography variant="body2" style={{ marginLeft: '5px' }}>
                {option.label}
              </Typography>

            </MenuItem>
          </Grid>
        ))}
      </Grid>
      {additionalFilters.length === 0 ? (
        <Grid
          container
          justifyContent="space-between"
          alignItems="center"
          padding={1}
        >
          <Typography variant="body2">Need more filters?</Typography>
          <Typography
            variant="body2"
            onClick={addAdditionalFilter}
            style={{ cursor: 'pointer', color: 'blue' }}
          >
            + Add Filter
          </Typography>
        </Grid>
      ) : (
        <Box padding={1}>
          <Typography variant="body2">More Filters</Typography>
        </Box>
      )}
      {additionalFilters.map((filter, index) => (
        <Grid
          container
          spacing={1}
          padding={1}
          key={index}
          alignItems="center"
        >
          <Grid item xs={5}>
            <TextField
              label="Filter By"
              select
              fullWidth
              SelectProps={{
                native: true
              }}
              value={filter.field}
              onChange={(e) =>
                handleAdditionalFilterChange(index, 'field', e.target.value)
              }
              size="small"
            >
              {/* Populate options dynamically */}
              <option value=""></option>
              <option value="option1">Option 1</option>
              <option value="option2">Option 2</option>
            </TextField>
          </Grid>
          <Grid item xs={5}>
            <TextField
              label="Filter Value"
              fullWidth
              value={filter.value}
              onChange={(e) =>
                handleAdditionalFilterChange(index, 'value', e.target.value)
              }
              size="small"
            />
          </Grid>
          <Grid item xs={2}>
            <IconButton onClick={() => removeAdditionalFilter(index)}>
              <CloseIcon fontSize="small" color="primary" />
            </IconButton>
          </Grid>
        </Grid>
      ))}
      {additionalFilters.length > 0 && (
        <MenuItem
          onClick={addAdditionalFilter}
          style={{ justifyContent: 'center' }}
        >
          <Typography
            variant="body2"
            style={{ cursor: 'pointer', color: 'blue' }}
          >
            + Add Filter
          </Typography>
        </MenuItem>
      )}
    </Menu>
  </>
};

export default Filter;