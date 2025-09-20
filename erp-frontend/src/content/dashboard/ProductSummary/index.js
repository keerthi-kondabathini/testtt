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

const ProductSummary = ({ title }) => {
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
              Total active items
            </Typography>
            <Typography variant="h1">45</Typography>
          </Stack>
          <Stack py={2} spacing={1}>
            <Typography variant="subtitle1" textTransform={'uppercase'}>
              Low stock items
            </Typography>
            <Typography variant="h1">10</Typography>
          </Stack>
          <Stack py={2} spacing={1}>
            <Typography variant="subtitle1" textTransform={'uppercase'}>
              Out of stock items
            </Typography>
            <Typography variant="h1">5</Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ProductSummary;
