//import { useState } from "react"
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import { Box, Stack, Typography } from '@mui/material';
import {
  selectDirection,
  selectColor,
  changeDirection
} from 'src/slices/CustomThemeSettingSlice';
import { useDispatch, useSelector } from 'react-redux';
const Direction = () => {
  const direction = [
    {
      id: 1,
      icon: ArrowCircleRightIcon,
      directionType: 'right'
    },
    {
      id: 2,
      icon: ArrowCircleLeftIcon,
      directionType: 'left'
    }
  ];
  //const [activeDirection,setActiveDirection] = useState("right")
  const activeDirection = useSelector(selectDirection);
  const color = useSelector(selectColor);
  const dispatch = useDispatch();
  return (
    <Stack rowGap={1}>
      <Typography variant="subtitle1">Direction</Typography>
      <Box gap={1} display={'flex'}>
        {direction.map((each) => (
          <Box
            key={each.id}
            width={'50%'}
            height={'90px'}
            display={'flex'}
            justifyContent={'center'}
            alignItems={'center'}
            borderRadius={1}
            sx={{
              backgroundColor:
                each.directionType === activeDirection ? 'white' : 'whiteSmoke',
              border: '1px solid lightGray'
            }}
            onClick={() => dispatch(changeDirection(each.directionType))}
          >
            {
              <each.icon
                sx={{
                  color: each.directionType === activeDirection ? color : ''
                }}
                fontSize="medium"
              />
            }
          </Box>
        ))}
      </Box>
    </Stack>
  );
};

export default Direction;
