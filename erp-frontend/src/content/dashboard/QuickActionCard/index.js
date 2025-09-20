import {
  Stack,
  Card,
  Typography,
  Divider,
  CardContent,
  CardHeader,
  Button,
  useTheme,
  IconButton
} from '@mui/material';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
// import ChevronRightIcon from '@mui/icons-material/ChevronRight';
// import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';

function QuickActionCard({ title }) {
  // const theme = useTheme();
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
        No quick actions
        {/* <Stack direction={'row'} gap={2} flexWrap={'wrap'}>
          {[...Array(10)].map((_, index) => (
            <Stack
              key={index}
              direction={'row'}
              spacing={1}
              p={1}
              borderRadius={0.5}
              border={1}
              borderColor={theme.palette.divider}
              alignItems={'center'}
            >
              <SettingsApplicationsIcon fontSize="small" />
              <Typography variant="h6">Stock Settings</Typography>
              <ChevronRightIcon fontSize="small" />
            </Stack>
          ))}
        </Stack> */}
      </CardContent>
    </Card>
  );
}

export default QuickActionCard;
