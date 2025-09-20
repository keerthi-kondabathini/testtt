import React from 'react';
import {
  Stack,
  Card,
  Divider,
  CardContent,
  CardHeader,
  useTheme,
  Typography,
  IconButton
} from '@mui/material';
import { Doughnut } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

// Register the necessary chart components
Chart.register(ArcElement, Tooltip, Legend);

const DoughnutChart = () => {
  const theme = useTheme();
  const title = 'Warehouse Overview';
  const data = {
    labels: [
      'Finished Goods',
      'RM - Components',
      'Semi Finished Goods',
      'Pack Materials',
      'Misc'
    ],
    datasets: [
      {
        data: [12, 19, 3, 20, 6],
        backgroundColor: [
          theme.palette.primary.light,
          theme.palette.warning.light,
          theme.palette.error.light,
          theme.palette.info.light,
          theme.palette.success.light
        ],
        borderColor: [
          theme.palette.primary.light,
          theme.palette.warning.light,
          theme.palette.error.light,
          theme.palette.info.light,
          theme.palette.success.light
        ]
      }
    ]
  };
  const options = {
    plugins: {
      legend: {
        position: 'bottom', // Position legend on the right side
        align: 'center', // Align legend in the center vertically
        labels: {
          font: {
            size: 13 // Make label text bigger
          },
          usePointStyle: true, // Use point style to make the color indicators circular
          padding: 15 // Add padding between legend labels
        }
      },
      tooltip: {
        enabled: true
      }
    },
    maintainAspectRatio: false // Allow chart to resize based on container
  };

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
          direction="column"
          alignItems="center"
          spacing={2}
          sx={{ height: 300 }} // Set a height for the container
        >
          {/* <Stack direction="row" spacing={2}>
            <Typography variant="h6">Daily</Typography>
            <Typography variant="h6">Weekly</Typography>
            <Typography variant="h6">Monthly</Typography>
          </Stack> */}
          <div style={{ width: '70%', height: '100%' }}>
            <Doughnut data={data} options={options} />
          </div>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default DoughnutChart;

// import React from 'react';
// import {
//   Stack,
//   Card,
//   Divider,
//   CardContent,
//   CardHeader,
//   useTheme,
//   Typography
// } from '@mui/material';
// import { Doughnut } from 'react-chartjs-2';
// import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';

// // Register the necessary chart components
// Chart.register(ArcElement, Tooltip, Legend);

// const DoughnutChart = () => {
//   const theme = useTheme();
//   const title = 'Warehouse Overview';
//   const data = {
//     labels: [
//       'Finished Goods',
//       'RM - Components',
//       'Semi Finished Goods',
//       'Pack Materials',
//       'Misc'
//     ],
//     datasets: [
//       {
//         data: [12, 19, 3, 20, 6],
//         backgroundColor: [
//           theme.palette.primary.light,
//           theme.palette.warning.light,
//           theme.palette.error.light,
//           theme.palette.info.light,
//           theme.palette.success.light
//         ],
//         borderColor: [
//           theme.palette.primary.light,
//           theme.palette.warning.light,
//           theme.palette.error.light,
//           theme.palette.info.light,
//           theme.palette.success.light
//         ]
//       }
//     ]
//   };
//   const options = {
//     plugins: {
//       legend: {
//         position: 'right', // Position legend on the right side
//         align: 'center', // Align legend in the center vertically
//         labels: {
//           font: {
//             size: 12 // Make label text bigger
//           },
//           usePointStyle: true, // Use point style to make the color indicators circular
//           padding: 15 // Add padding between legend labels
//         }
//       },
//       tooltip: {
//         enabled: true
//       }
//     },
//     maintainAspectRatio: false // Allow chart to resize based on container
//   };

//   return (
//     <Card>
//       <CardHeader title={title} />
//       <Divider />
//       <CardContent>
//         <Stack
//           direction="column"
//           alignItems="center"
//           spacing={2}
//           sx={{ height: 400 }} // Set a height for the container
//         >
//           {/* <Stack direction="row" spacing={2}>
//             <Typography variant="h6">Daily</Typography>
//             <Typography variant="h6">Weekly</Typography>
//             <Typography variant="h6">Monthly</Typography>
//           </Stack> */}
//           <div style={{ width: '70%', height: '100%' }}>
//             <Doughnut data={data} options={options} />
//           </div>
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// };

// export default DoughnutChart;
