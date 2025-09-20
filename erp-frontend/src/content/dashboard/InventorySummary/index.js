import {
  Stack,
  Card,
  Typography,
  Divider,
  CardContent,
  CardHeader,
  IconButton
} from '@mui/material';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

const InventorySummary = ({ title }) => {
  return (
    <Card>
      <CardHeader
        title={title}
        action={
          <IconButton data-drag-handle>
            <DragIndicatorIcon />
          </IconButton>
        }
      />
      <Divider />
      <CardContent>
        <Stack
          direction={{ sm: 'row', xs: 'column' }}
          justifyContent="space-evenly"
          alignItems="stretch"
          divider={<Divider orientation="vertical" flexItem />}
          spacing={0}
        >
          <Stack py={2} spacing={1}>
            <Typography variant="subtitle1" textTransform={'uppercase'}>
              In hand
            </Typography>
            <Typography variant="h1">535</Typography>
            {/* <sub style={{ fontSize: 15 }}>Qty</sub> */}
          </Stack>
          <Stack py={2} spacing={1}>
            <Typography variant="subtitle1" textTransform={'uppercase'}>
              To be received
            </Typography>
            <Typography variant="h1">73</Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default InventorySummary;
