import {
  Box,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  alpha,
  styled
} from '@mui/material';
import { useSelector } from 'react-redux';
import ArrowBackTwoToneIcon from '@mui/icons-material/ArrowBackTwoTone';
import { useNavigate } from 'react-router-dom';
import { capitalizeAndRemoveChar } from 'src/services/commonService';
import { selectTitle } from 'src/slices/dynamicSlice';

const RootWrapper = styled(Box)(
  () => `
        flex: 1;
    `
);

const IconButtonWrapper = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.8)
  }
}));

function PageHeader({ currentItem }) {
  const title = useSelector(selectTitle);
  const navigate = useNavigate();
  const formattedTitle = capitalizeAndRemoveChar(title);

  return (
    <RootWrapper>
      <Grid
        container
        justifyContent="space-between"
        alignItems="center"
        spacing={1}
      >
        <Grid item>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Box>
              <Typography variant="h3" component="h3" gutterBottom>
                Process {formattedTitle} - {currentItem?.number}
              </Typography>
              <Typography variant="body1">
                Fill in the fields below to process {formattedTitle}.
              </Typography>
            </Box>
          </Box>
        </Grid>
        <Grid item>
          <Stack direction={'row'} alignItems={'center'} spacing={1}>
            <Tooltip title={`Go back`}>
              <IconButtonWrapper size="small" onClick={() => navigate(-1)}>
                <ArrowBackTwoToneIcon />
              </IconButtonWrapper>
            </Tooltip>
          </Stack>
        </Grid>
      </Grid>
    </RootWrapper>
  );
}

export default PageHeader;
