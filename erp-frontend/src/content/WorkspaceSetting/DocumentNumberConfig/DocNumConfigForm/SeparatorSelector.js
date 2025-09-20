import {
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Tooltip
} from '@mui/material';
import { useEffect, useState } from 'react';
import CustomPopover from 'src/components/CustomPopover';
import { useFormikContext } from 'formik';

const separatorOptions = [
  { value: '-', label: 'Hyphen (-)' },
  { value: '/', label: 'Slash (/)' },
  { value: '_', label: 'Underscore (_)' },
  { value: '|', label: 'Pipe (|)' }
];

const isLastCharSeparator = (prefix) => {
  // Extract the last character from the current prefix
  const lastChar = prefix.slice(-1);
  return separatorOptions.some((opt) => opt.value === lastChar);
};

const initialState = (prefix) => {
  if (isLastCharSeparator(prefix.slice(-1))) {
    const foundData = separatorOptions.find(
      (separatorOption) => separatorOption.value === prefix.slice(-1)
    );
    return foundData;
  } else {
    return null;
  }
};

const SeparatorSelector = ({ name, prefixValue }) => {
  const { setFieldValue } = useFormikContext();
  const [separator, setSeparator] = useState(() => initialState(prefixValue));
  const [separatorPopover, setSeparatorPopover] = useState(null);

  const handleSeparatorPopoper = (event) => {
    setSeparatorPopover((prevState) =>
      prevState ? null : event.currentTarget
    );
  };

  const handleSeparatorChange = (option) => {
    let newPrefix = isLastCharSeparator(prefixValue.slice(-1))
      ? prefixValue.slice(0, -1) + option.value
      : prefixValue + option.value;

    setSeparator(option);
    setFieldValue(name, newPrefix);
    setSeparatorPopover(null); // Close the popover after selection
  };

  useEffect(() => {
    if (isLastCharSeparator(prefixValue.slice(-1))) {
      const foundData = separatorOptions.find(
        (separatorOption) => separatorOption.value === prefixValue.slice(-1)
      );
      setSeparator(foundData);
    } else {
      setSeparator(null);
    }
  }, [prefixValue]);
  return (
    <>
      <Tooltip title={'Select Separator'}>
        <Button
          type="button"
          variant="contained"
          onClick={handleSeparatorPopoper}
          sx={{
            px: 3,
            borderTopLeftRadius: '0',
            borderBottomLeftRadius: '0'
          }}
        >
          {separator ? separator.value : 'Separator'}
        </Button>
      </Tooltip>
      <CustomPopover
        anchorEl={separatorPopover}
        open={Boolean(separatorPopover)}
        onClose={handleSeparatorPopoper}
        slotProps={{
          paper: {
            sx: {
              mt: 0.5 // Offset to position from the top
            }
          }
        }}
      >
        <List dense>
          {separatorOptions.map((option) => (
            <ListItemButton
              key={option.value}
              onClick={() => handleSeparatorChange(option)}
              selected={separator?.value === option.value}
            >
              <ListItemText primary={option.label} />
            </ListItemButton>
          ))}
        </List>
      </CustomPopover>
    </>
  );
};

export default SeparatorSelector;
