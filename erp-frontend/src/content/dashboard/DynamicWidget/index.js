import {
  Card,
  Typography,
  Divider,
  CardContent,
  CardHeader,
  IconButton
} from '@mui/material';
import { useSelector } from 'react-redux';
import { selectWidget } from 'src/slices/widgetSlice';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

const DynamicWidgetCard = ({ widgetId }) => {
  const { widgets: allWidget } = useSelector(selectWidget);
  console.log(allWidget, 'allwidget');
  const widget = allWidget.find((widgetItem) => widgetItem.id === widgetId);
  return (
    <Card>
      <CardHeader
        title={widget?.name || 'No Name'}
        action={
          <IconButton data-drag-handle>
            <DragIndicatorIcon />
          </IconButton>
        }
      />
      <Divider />
      <CardContent></CardContent>
    </Card>
  );
};

export default DynamicWidgetCard;
