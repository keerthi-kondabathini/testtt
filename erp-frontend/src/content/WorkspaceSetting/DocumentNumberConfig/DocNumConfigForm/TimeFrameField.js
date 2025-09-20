import { Autocomplete, Stack, TextField } from '@mui/material';
import { useFormikContext } from 'formik';
import SeparatorSelector from './SeparatorSelector';
import TimeFrameOption from './TimeFrameOption';

const timeframeOptions = [
  { value: 'YYYY', label: 'Full Year (e.g., 2024)' },
  { value: 'MM', label: 'Month (e.g., 01, 02, ..., 12)' },
  { value: 'DD', label: 'Day of the Month (e.g., 01, 02, ..., 31)' },
  { value: 'YYYY-MM', label: 'Year and Month (e.g., 2024-07)' },
  { value: 'YYYY-MM-DD', label: 'Year, Month, and Day (e.g., 2024-07-27)' },
  { value: 'YYYY-QQ', label: 'Year and Quarter (e.g., 2024-Q2)' },
  { value: 'YYYY-WW', label: 'Year and Week (e.g., 2024-W31)' },
  { value: 'YYYY-DDD', label: 'Year and Day of Year (e.g., 2024-207)' },
  { value: 'YY', label: 'Two-digit Year (e.g., 24)' },
  { value: 'MMM', label: 'Abbreviated Month Name (e.g., Jan, Feb, ..., Dec)' },
  {
    value: 'MMMM',
    label: 'Full Month Name (e.g., January, February, ..., December)'
  },
  {
    value: 'dddd',
    label: 'Full Day Name (e.g., Monday, Tuesday, ..., Sunday)'
  },
  { value: 'ddd', label: 'Abbreviated Day Name (e.g., Mon, Tue, ..., Sun)' },
  { value: 'HH', label: 'Hour (24-hour format) (e.g., 00, 01, ..., 23)' },
  { value: 'mm', label: 'Minutes (e.g., 00, 01, ..., 59)' },
  { value: 'ss', label: 'Seconds (e.g., 00, 01, ..., 59)' }
];

const TimeFrameField = () => {
  const { setFieldValue, values } = useFormikContext();
  const inputValue = values.timeframe_prefix;

  const handleOptionClick = (option) => {
    // Regular expression to match the last set of brackets and their content
    const regex = /\[([^\]]*)$/;

    let newValue;

    if (regex.test(inputValue)) {
      // If there are existing brackets, replace the content inside the last set of brackets
      newValue = inputValue.replace(regex, `[${option.value}]`);
    } else {
      // If no brackets are found, simply append the new option in brackets
      newValue = `${inputValue}[${option.value}]`;
    }

    setFieldValue('timeframe_prefix', newValue);
  };

  const handleInputChange = (event, value) => {
    console.log(value, 'value');
    setFieldValue('timeframe_prefix', value);
  };

  // Function to filter options based on text between brackets
  const filterOptions = (options, { inputValue }) => {
    // Match text after the last opening bracket `[`
    const match = inputValue.match(/\[([^\]]*)$/);

    if (match) {
      // Filter based on the text following the last opening bracket `[`
      const filterText = match[1].toLowerCase();
      return options.filter((option) =>
        option.value.toLowerCase().includes(filterText)
      );
    }

    // Show all options if no brackets or if text is before closing bracket
    return options;
  };

  return (
    <>
      <Stack direction={'row'}>
        <Autocomplete
          disablePortal
          freeSolo
          options={timeframeOptions}
          filterOptions={filterOptions}
          inputValue={inputValue}
          onInputChange={handleInputChange}
          disableCloseOnSelect
          fullWidth
          sx={{
            '& .MuiAutocomplete-option': {
              // Remove hover and active styles
              '&:hover': {
                backgroundColor: 'transparent'
              },
              '&.Mui-selected': {
                backgroundColor: 'transparent'
              },
              // Remove other potential styling
              '&:active': {
                backgroundColor: 'transparent'
              }
            },
            '& .MuiAutocomplete-inputRoot': {
              borderTopRightRadius: '0',
              borderBottomRightRadius: '0'
            }
          }}
          renderOption={(_, option) => (
            <TimeFrameOption
              key={option.value}
              option={option}
              handleOptionClick={handleOptionClick}
            />
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Timeframe Prefix"
              name="timeframe_prefix"
            />
          )}
        />
        <SeparatorSelector
          name={'timeframe_prefix'}
          prefixValue={values.timeframe_prefix}
        />
      </Stack>
    </>
  );
};

export default TimeFrameField;
