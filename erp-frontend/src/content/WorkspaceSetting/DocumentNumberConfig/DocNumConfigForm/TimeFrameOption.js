import React, { useState, useRef, useEffect } from 'react';
import {
  List,
  ListItem,
  Stack,
  Typography,
  Button,
  Popper,
  Box,
  useTheme
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const TimeFrameOption = ({ option, handleOptionClick }) => {
  const theme = useTheme();
  const [infoPopover, setInfoPopover] = useState(null);
  const popperRef = useRef(null);

  // Toggle popover visibility
  const handleInfoPopoper = (event) => {
    event.stopPropagation();
    setInfoPopover((prevState) => (prevState ? null : event.currentTarget));
  };

  // Close popover if click is outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popperRef.current && !popperRef.current.contains(event.target)) {
        setInfoPopover(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <List key={option.value} dense>
        <ListItem
          sx={{ p: 0, display: 'flex', justifyContent: 'space-between' }}
        >
          <Stack direction={'row'} alignItems={'center'} gap={1}>
            <Typography variant="body2">{`[${option.value}]`}</Typography>
            <InfoOutlinedIcon
              sx={{ cursor: 'pointer' }}
              fontSize="12px"
              color="primary"
              onClick={handleInfoPopoper}
            />
          </Stack>
          <Button
            sx={{ p: 0 }}
            type="button"
            variant="text"
            size="small"
            onClick={() => handleOptionClick(option)}
            startIcon={<AddIcon />}
          >
            Add
          </Button>
        </ListItem>
      </List>
      <Popper
        ref={popperRef}
        anchorEl={infoPopover}
        open={Boolean(infoPopover)}
        placement="bottom"
        sx={{ zIndex: 1300 }} // Ensure it's on top of other elements
      >
        <Box
          border={1}
          borderColor={theme.palette.divider}
          sx={{ p: 2, borderRadius: 0.5, bgcolor: 'background.paper' }}
        >
          <Typography variant="body1">{option.label}</Typography>
        </Box>
      </Popper>
    </>
  );
};

export default TimeFrameOption;
