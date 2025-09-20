import {
  Box,
  Card,
  Checkbox,
  Link,
  Stack,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
  useTheme
} from '@mui/material';
import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  LabelError,
  LabelSuccess,
  LabelWarning,
  TableHeadWrapper,
  TableRowDivider,
  TableWrapper
} from 'src/components/Styled';
import ActionTableCell from './ActionTableCell';
import {
  EngineeringRounded,
  EventAvailableRounded,
  NorthRounded,
  SouthRounded
} from '@mui/icons-material';
import moment from 'moment';

const InHouseMaterialTab = ({ currentItem }) => {
  const { t } = useTranslation();
  const theme = useTheme();

  const [tableData, setTableData] = useState();
  const [selectedRows, setSelectedRows] = useState([]);

  console.log('tableData', tableData);

  const handleSelectRows = (item) => {
    setSelectedRows((prevSelectedRows) =>
      prevSelectedRows?.some(({ product }) => product?.id === item?.product?.id)
        ? prevSelectedRows?.filter(
            ({ product }) => product?.id !== item?.product?.id
          )
        : [...prevSelectedRows, item]
    );
  };

  useEffect(() => {
    if (currentItem?.items) {
      const inHouseMaterials = currentItem?.items?.filter(
        (item) => item?.product?.is_manufactured === true
      );
      setTableData(inHouseMaterials);
    }
  }, [currentItem.items]);

  const renderStatus = (row) => {
    const reserved = row?.process_status?.find(
      (status) => status?.type === 'reserved'
    )?.qty;

    const processing = row?.process_status?.find(
      (status) => status?.type === 'processing'
    );
    return (
      <Stack direction="row" gap={1}>
        {reserved?.qty >= row?.qty ? (
          <LabelSuccess>Available</LabelSuccess>
        ) : processing && processing?.expected_date ? (
          <LabelWarning>
            {processing?.expected_date
              ? moment(processing?.expected_date).format('D MMM Y')
              : '-'}
          </LabelWarning>
        ) : (
          <LabelError>Not Available</LabelError>
        )}
      </Stack>
    );
  };

  const tableHeaders = [
    t('Item'),
    t('Required'),
    t('In-Hand'),
    t('In/Out'),
    // t('UOM'),
    t('Status')
  ];
  return (
    <Card>
      <Box
        px={3}
        py={2}
        display="flex"
        alignItems="center"
        justifyContent="space-between"
      >
        <Box>
          <Typography
            gutterBottom
            sx={{ fontSize: `${theme.typography.pxToRem(16)}` }}
            variant="h4"
          >
            {t('In-House Material')}
          </Typography>
        </Box>
        {/* <Stack direction="row" spacing={1}>
          <Badge
            //  badgeContent={PRCart?.length}
            color="primary"
          >
            <Button
              variant="contained"
              size="small"
              startIcon={<EngineeringRounded />}
            >
              Make WO
            </Button>
          </Badge>
          <Badge color="primary">
            <Button
              variant="outlined"
              size="small"
              startIcon={<EventAvailableRounded />}
            >
              Reserve
            </Button>
          </Badge>
        </Stack> */}
      </Box>
      <Box px={3} pb={3}>
        <TableContainer>
          <TableWrapper>
            <TableHeadWrapper>
              <TableRow>
                <TableCell />
                {tableHeaders.map((header, index) => (
                  <TableCell key={`${header}_${index}`}>{header}</TableCell>
                ))}
                <TableCell />
              </TableRow>
            </TableHeadWrapper>
            <TableBody>
              {!tableData || tableData?.length === 0 ? (
                <>No Data</>
              ) : (
                tableData?.map((item, index) => (
                  <Fragment key={`${item?.id}_${index}`}>
                    <TableRow hover>
                      <TableCell padding="checkbox">
                        <div>
                          <Checkbox
                            size="small"
                            checked={selectedRows?.some(
                              ({ product }) => product?.id === item?.product?.id
                            )}
                            onChange={() => handleSelectRows(item)}
                          />
                        </div>
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Link
                            href={`/product/view/${item?.product?.id}`}
                            variant="h5"
                            noWrap
                          >
                            {item?.product?.name}
                          </Link>
                          <Typography variant="subtitle1" fontSize={12} noWrap>
                            {item?.product?.product_code}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Typography variant="h5" noWrap>
                            {item?.qty} {item?.uom?.name}
                          </Typography>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Typography variant="h5" noWrap>
                            {item?.stock?.in_hand || '_'}
                          </Typography>
                        </div>
                      </TableCell>
                      <TableCell>
                        <TableCell>
                          <Stack direction="row" gap={1}>
                            <Stack direction="row" alignItems="center">
                              <Typography variant="h5" noWrap>
                                {item?.stock?.inward_reserve}
                              </Typography>
                              <SouthRounded fontSize="small" />
                            </Stack>
                            <Stack direction="row" alignItems="center">
                              <Typography variant="h5" noWrap>
                                {item?.stock?.outward_reserve}
                              </Typography>
                              <NorthRounded fontSize="small" />
                            </Stack>
                          </Stack>
                        </TableCell>
                      </TableCell>
                      <TableCell>
                        <div>{renderStatus(item)}</div>
                      </TableCell>
                      <ActionTableCell
                        row={item}
                        view="inhouse"
                        currentItem={currentItem}
                      />
                    </TableRow>
                    <TableRowDivider />
                  </Fragment>
                ))
              )}
            </TableBody>
          </TableWrapper>
        </TableContainer>
      </Box>
    </Card>
  );
};

export default InHouseMaterialTab;
