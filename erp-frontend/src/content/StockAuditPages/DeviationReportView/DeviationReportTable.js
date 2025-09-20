import {
  alpha,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  useTheme
} from '@mui/material';
import SouthIcon from '@mui/icons-material/South';
import NorthIcon from '@mui/icons-material/North';
import CustomCardWithSearch from 'src/components/CustomCardWithSearch';
import useFetchData from 'src/hooks/useFetchData';
import useSearch from 'src/hooks/useSearch';
import RowCommentCell from './RowCommentCell';
import DOMPurify from 'dompurify';
const sanitizeHtml = (html) => {
  const cleanHtml = DOMPurify.sanitize(html);
  return cleanHtml.replace(/<[^>]*>?/gm, '');
};
const DeviationReportTable = ({ currentItem }) => {
  const theme = useTheme();
  const getRowBackgroundColor = (actualQty, systemQty) => {
    if (actualQty === systemQty) {
      return alpha(theme.palette.success.main, 0.2);
    }
    return alpha(theme.palette.warning.main, 0.2);
  };
  const { data, isFetching, setData } = useFetchData({
    endPoint: 'audit_record',
    populate: 'product location',
    query: { audit: currentItem?.id }
  });
  const { searchTerm, handleSearchChange, filteredItems } = useSearch(
    data,
    'product.name'
  );
  if (isFetching) return <Skeleton variant="rounded" height={'30vh'} />;
  return (
    <CustomCardWithSearch
      title={`Stock details by ${
        currentItem?.audit_type === 'stock_audit' ? currentItem?.split_by : ''
      }`}
      searchTerm={searchTerm}
      handleSearchChange={handleSearchChange}
    >
      <Table sx={{ minWidth: 700, tableLayout: 'fixed' }} size="small">
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>System Qty</TableCell>
            <TableCell>Actual Qty</TableCell>
            <TableCell>Comments</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredItems?.length ? (
            filteredItems.map((item, index) => (
              <TableRow
                key={item.id}
                sx={{
                  backgroundColor: getRowBackgroundColor(
                    item.actual_quantity,
                    item.system_quantity
                  )
                }}
              >
                <TableCell>{item?.product?.name || '-'}</TableCell>
                <TableCell>{item?.location?.name || '-'}</TableCell>
                <TableCell>{item?.system_quantity || '-'}</TableCell>
                <TableCell>
                  <Stack direction={'row'} alignItems={'center'}>
                    <span>{item?.actual_quantity || '-'}</span>
                    {item?.actual_quantity > item?.system_quantity ? (
                      <NorthIcon sx={{ fontSize: 15 }} />
                    ) : item?.actual_quantity < item?.system_quantity ? (
                      <SouthIcon sx={{ fontSize: 15 }} />
                    ) : null}
                  </Stack>
                </TableCell>
                <TableCell>
                  {currentItem.status === 'reconcilled' ? (
                    sanitizeHtml(item.comments) || '-'
                  ) : (
                    <RowCommentCell
                      data={data}
                      item={item}
                      setData={setData}
                      index={index}
                    />
                  )}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5}>No audit records found.</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </CustomCardWithSearch>
  );
};

export default DeviationReportTable;

// import {
//   alpha,
//   Skeleton,
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
//   useTheme
// } from '@mui/material';
// import CustomCardWithSearch from 'src/components/CustomCardWithSearch';
// import useFetchData from 'src/hooks/useFetchData';
// import useSearch from 'src/hooks/useSearch';

// const DeviationReportTable = ({ currentItem }) => {
//   const theme = useTheme();
//   const getRowBackgroundColor = (actualQty, systemQty) => {
//     if (actualQty === systemQty) {
//       return alpha(theme.palette.success.main, 0.2);
//     }
//     return alpha(theme.palette.warning.main, 0.2);
//   };
//   const { data, isFetching } = useFetchData({
//     endPoint: 'audit_record',
//     populate: 'product location',
//     query: { audit: currentItem?.id }
//   });

//   const { searchTerm, handleSearchChange, filteredItems } = useSearch(
//     data,
//     'product.name'
//   );

//   if (isFetching) return <Skeleton variant="rounded" height={'30vh'} />;
//   return (
//     <CustomCardWithSearch
//       title={'Stock Deviation Details'}
//       searchTerm={searchTerm}
//       handleSearchChange={handleSearchChange}
//     >
//       <Table sx={{ minWidth: 700, tableLayout: 'fixed' }} size="small">
//         <TableHead>
//           <TableRow>
//             <TableCell>Product</TableCell>
//             <TableCell>Location</TableCell>
//             <TableCell>System Qty</TableCell>
//             <TableCell>Physical Qty</TableCell>
//             <TableCell>Comments</TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {filteredItems.map((item, index) => (
//             <TableRow
//               key={item.id}
//               sx={{
//                 backgroundColor: getRowBackgroundColor(
//                   item.actual_quantity,
//                   item.system_quantity
//                 )
//               }}
//             >
//               <TableCell>{item?.product?.name || '-'}</TableCell>
//               <TableCell>{item?.location?.name || '-'}</TableCell>
//               <TableCell>{item?.system_quantity || '-'}</TableCell>
//               <TableCell>{item?.actual_quantity || '-'}</TableCell>
//               <TableCell>{item?.reason || '-'}</TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </CustomCardWithSearch>
//   );
// };

// export default DeviationReportTable;
