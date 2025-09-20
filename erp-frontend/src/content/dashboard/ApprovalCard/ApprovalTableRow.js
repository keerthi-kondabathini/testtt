import * as React from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useTranslation } from 'react-i18next';
import { Box, IconButton, styled, Tooltip, useTheme } from '@mui/material';
import LaunchTwoToneIcon from '@mui/icons-material/LaunchTwoTone';
import { Link as RouterLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAppConfigData } from 'src/slices/appConfigSlice';
import { useMemo } from 'react';

const IconButtonWrapper = styled(IconButton)(
  ({ theme }) => `
      transition: ${theme.transitions.create(['transform', 'background'])};
      transform: scale(1);
      transform-origin: center;
  
      &:hover {
          transform: scale(1.1);
      }
    `
);

const ApprovalTableRow = ({ approvalRequest }) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { menuItems } = useSelector(selectAppConfigData);

  const viewLink = useMemo(() => {
    if (!menuItems.length) {
      return ''; // Return an empty string if menuItems is empty
    }

    // Find the menu item with the matching entity
    const foundMenuItem = menuItems
      .flatMap((menuItem) => menuItem.items)
      .find((item) => item.entity === approvalRequest.entity);

    // Return the constructed link if found, otherwise return an empty string
    return foundMenuItem
      ? `/${foundMenuItem.link}/view/${approvalRequest.document_id}?approveReqId=${approvalRequest.id}`
      : '';
  }, [menuItems, approvalRequest]);

  return (
    <>
      <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
        <TableCell component="th" scope="row">
          {approvalRequest?.title}
        </TableCell>
        <TableCell>
          {approvalRequest?.requested_by?.name ||
            approvalRequest?.requested_by?.username}
        </TableCell>
        <TableCell align="center">
          <Box>
            <Tooltip title={t('View Document')} arrow>
              <IconButtonWrapper
                component={RouterLink}
                to={viewLink}
                size="small"
                sx={{
                  ml: 1,
                  backgroundColor: `${theme.colors.info.lighter}`,
                  color: `${theme.colors.info.main}`,
                  transition: `${theme.transitions.create(['all'])}`,

                  '&:hover': {
                    backgroundColor: `${theme.colors.info.main}`,
                    color: `${theme.palette.getContrastText(
                      theme.colors.info.main
                    )}`
                  }
                }}
              >
                <LaunchTwoToneIcon fontSize="small" />
              </IconButtonWrapper>
            </Tooltip>
          </Box>
        </TableCell>
      </TableRow>
    </>
  );
};

export default ApprovalTableRow;
