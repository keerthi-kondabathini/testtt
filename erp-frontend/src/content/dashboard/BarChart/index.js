import React from 'react';
import {
  Stack,
  Card,
  Divider,
  CardContent,
  CardHeader,
  useTheme,
  IconButton
} from '@mui/material';
import { Bar } from 'react-chartjs-2';
import {
  Chart,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

// Register the necessary chart components
Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const BarChart = () => {
  const theme = useTheme();
  const title = 'Available Stock';

  const products = ['Product A', 'Product B', 'Product C'];

  const data = {
    labels: products,
    datasets: [
      {
        label: 'Available',
        data: [50, 30, 20], // Data for Available
        backgroundColor: theme.palette.primary.light,
        borderColor: theme.palette.primary.main,
        borderWidth: 1
      },
      {
        label: 'Reserved',
        data: [30, 40, 10], // Data for Reserved
        backgroundColor: theme.palette.warning.light,
        borderColor: theme.palette.warning.main,
        borderWidth: 1
      },
      {
        label: 'Returns',
        data: [5, 7, 3], // Data for Returns
        backgroundColor: theme.palette.error.light,
        borderColor: theme.palette.error.main,
        borderWidth: 1
      }
    ]
  };

  const options = {
    indexAxis: 'y', // Make the bar chart horizontal
    scales: {
      x: {
        beginAtZero: true, // Ensure the x-axis starts at zero
        stacked: true // Stack the bars on the x-axis
      },
      y: {
        stacked: true // Stack the bars on the y-axis
      }
    },
    plugins: {
      legend: {
        position: 'top', // Position legend at the top
        align: 'center', // Align legend in the center
        labels: {
          font: {
            size: 12 // Make label text bigger
          },
          usePointStyle: true, // Use point style to make the color indicators circular
          padding: 15 // Add padding between legend labels
        }
      },
      tooltip: {
        enabled: true
      }
    },
    maintainAspectRatio: false, // Allow chart to resize based on container
    barPercentage: 0.4, // Adjust bar thickness
    categoryPercentage: 0.6, // Adjust space between bars
    barStack: 0 //gap between bar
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
          sx={{ height: 400, width: '100%' }} // Set dimensions for the chart
        >
          {/* <Stack direction="row" spacing={2}>
            {['Available', 'Reserved', 'Returns'].map((label, index) => (
              <Typography variant="h6" key={index}>
                {label}
              </Typography>
            ))}
          </Stack> */}
          <div style={{ width: '100%', height: '100%' }}>
            <Bar data={data} options={options} />
          </div>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default BarChart;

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
// import { Bar } from 'react-chartjs-2';
// import {
//   Chart,
//   BarElement,
//   CategoryScale,
//   LinearScale,
//   Tooltip,
//   Legend
// } from 'chart.js';

// // Register the necessary chart components
// Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

// const BarChart = () => {
//   const theme = useTheme();
//   const title = 'Warehouse Overview';

//   const products = ['Product A', 'Product B', 'Product C'];
//   const availableData = [50, 30, 20]; // Data for Available
//   const reservedData = [30, 40, 10]; // Data for Reserved
//   const returnsData = [5, 7, 3]; // Data for Returns

//   const data = {
//     labels: products,
//     datasets: [
//       {
//         label: 'Available',
//         data: availableData,
//         backgroundColor: theme.palette.primary.light,
//         borderColor: theme.palette.primary.main,
//         borderWidth: 1
//       },
//       {
//         label: 'Reserved',
//         data: reservedData,
//         backgroundColor: theme.palette.warning.light,
//         borderColor: theme.palette.warning.main,
//         borderWidth: 1
//       },
//       {
//         label: 'Returns',
//         data: returnsData,
//         backgroundColor: theme.palette.error.light,
//         borderColor: theme.palette.error.main,
//         borderWidth: 1
//       }
//     ]
//   };

//   const options = {
//     indexAxis: 'y', // Make the bar chart horizontal
//     scales: {
//       x: {
//         beginAtZero: true // Ensure the x-axis starts at zero
//       }
//     },
//     plugins: {
//       legend: {
//         position: 'top', // Position legend at the top
//         align: 'center', // Align legend in the center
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
//           sx={{ height: 400, width: '100%' }} // Set dimensions for the chart
//         >
//           <div style={{ width: '100%', height: '100%' }}>
//             <Bar data={data} options={options} />
//           </div>
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// };

// export default BarChart;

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
// import { Bar } from 'react-chartjs-2';
// import {
//   Chart,
//   BarElement,
//   CategoryScale,
//   LinearScale,
//   Tooltip,
//   Legend
// } from 'chart.js';

// // Register the necessary chart components
// Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

// const BarChart = () => {
//   const theme = useTheme();
//   const title = 'Available Stock';

//   const products = ['Product A', 'Product B', 'Product C'];
//   const availableData = [50, 30, 20]; // Data for Available
//   const reservedData = [30, 40, 10]; // Data for Reserved
//   const returnsData = [5, 7, 3]; // Data for Returns

//   const data = {
//     labels: products,
//     datasets: [
//       {
//         label: 'Available',
//         data: availableData,
//         backgroundColor: theme.palette.primary.light,
//         borderColor: theme.palette.primary.main,
//         borderWidth: 1
//       },
//       {
//         label: 'Reserved',
//         data: reservedData,
//         backgroundColor: theme.palette.warning.light,
//         borderColor: theme.palette.warning.main,
//         borderWidth: 1
//       },
//       {
//         label: 'Returns',
//         data: returnsData,
//         backgroundColor: theme.palette.error.light,
//         borderColor: theme.palette.error.main,
//         borderWidth: 1
//       }
//     ]
//   };

//   const options = {
//     indexAxis: 'y', // Make the bar chart horizontal
//     scales: {
//       x: {
//         beginAtZero: true // Ensure the x-axis starts at zero
//       }
//     },
//     plugins: {
//       legend: {
//         position: 'top', // Position legend at the top
//         align: 'center', // Align legend in the center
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
//           sx={{ height: 400, width: '100%' }} // Set dimensions for the chart
//         >
//           <div style={{ width: '100%', height: '100%' }}>
//             <Bar data={data} options={options} />
//           </div>
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// };

// export default BarChart;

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
// import { Bar } from 'react-chartjs-2';
// import {
//   Chart,
//   BarElement,
//   CategoryScale,
//   LinearScale,
//   Tooltip,
//   Legend
// } from 'chart.js';

// // Register the necessary chart components
// Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

// const BarChart = () => {
//   const theme = useTheme();
//   const title = 'Warehouse Overview';

//   const data = {
//     labels: ['Available', 'Reserved', 'Returns'], // Categories on the y-axis
//     datasets: [
//       {
//         label: 'Quantity',
//         data: [50, 30, 20], // Values corresponding to each category
//         backgroundColor: [
//           theme.palette.primary.light,
//           theme.palette.warning.light,
//           theme.palette.error.light
//         ],
//         borderColor: [
//           theme.palette.primary.main,
//           theme.palette.warning.main,
//           theme.palette.error.main
//         ],
//         borderWidth: 1
//       }
//     ]
//   };

//   const options = {
//     indexAxis: 'y', // Make the bar chart horizontal
//     scales: {
//       x: {
//         beginAtZero: true // Ensure the x-axis starts at zero
//       }
//     },
//     plugins: {
//       legend: {
//         display: false // Hide the legend
//       },
//       tooltip: {
//         enabled: true
//       }
//     }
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
//           sx={{ height: 400, width: '100%' }} // Set dimensions for the chart
//         >
//           <Bar data={data} options={options} />
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// };

// export default BarChart;
