import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import {
  Box,
  Collapse,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import { Fragment, useState } from 'react';

const tableHeaders = [
  'Product',
  'Material Type',
  'Required',
  'In-Hand',
  'Status'
];

const sampleData = [
  {
    item: {
      _id: '6700027382e6b3c2d210bffa',
      name: 'Laptop screen',
      is_service: false,
      product_type: 'Subassemblies',
      tags: [],
      isPublic: true,
      is_purchased: false,
      is_manufactured: true,
      is_sold: false,
      workspace: '6610e2c38d563909b2dd1740',
      uom: '6698ee8047fe2f94745a2522',
      product_code: 'PRO-007',
      id: '6700027382e6b3c2d210bffa'
    },
    qty: 10,
    uom: {
      _id: '6698ee8047fe2f94745a2522',
      name: 'piece',
      symbol: 'pcs',
      type: 'number',
      id: '6698ee8047fe2f94745a2522'
    },
    isAvailable: false,
    inHandQty: 0,
    itemBom: [
      {
        item: {
          _id: '6700029b82e6b3c2d210c042',
          name: 'Screen Frame',
          is_service: false,
          product_type: 'Raw Materials',
          tags: [],
          isPublic: true,
          is_purchased: true,
          is_manufactured: false,
          is_sold: false,
          workspace: '6610e2c38d563909b2dd1740',
          uom: '6698ee8047fe2f94745a2522',
          product_code: 'PRO-008',
          id: '6700029b82e6b3c2d210c042'
        },
        qty: 30,
        uom: {
          _id: '6698ee8047fe2f94745a2522',
          name: 'piece',
          symbol: 'pcs',
          type: 'number',
          id: '6698ee8047fe2f94745a2522'
        },
        isAvailable: false,
        inHandQty: 0
      },
      {
        item: {
          _id: '670002ba82e6b3c2d210c08a',
          name: 'glass',
          is_service: false,
          product_type: 'Raw Materials',
          tags: [],
          price: 500,
          isPublic: true,
          is_purchased: false,
          is_manufactured: true,
          is_sold: false,
          workspace: '6610e2c38d563909b2dd1740',
          uom: '6698ee8047fe2f94745a2522',
          product_code: 'PRO-009',
          id: '670002ba82e6b3c2d210c08a'
        },
        qty: 25,
        uom: {
          _id: '6698ee8047fe2f94745a2522',
          name: 'piece',
          symbol: 'pcs',
          type: 'number',
          id: '6698ee8047fe2f94745a2522'
        },
        isAvailable: false,
        inHandQty: 0
      }
    ]
  },
  {
    item: {
      _id: '670002e282e6b3c2d210c0e0',
      name: 'Mother-board',
      is_service: false,
      product_type: 'Subassemblies',
      tags: [],
      isPublic: true,
      is_purchased: false,
      is_manufactured: true,
      is_sold: false,
      workspace: '6610e2c38d563909b2dd1740',
      uom: '6698ee8047fe2f94745a2522',
      product_code: 'PRO-010',
      id: '670002e282e6b3c2d210c0e0'
    },
    qty: 12,
    uom: {
      _id: '6698ee8047fe2f94745a2522',
      name: 'piece',
      symbol: 'pcs',
      type: 'number',
      id: '6698ee8047fe2f94745a2522'
    },
    isAvailable: false,
    inHandQty: 0,
    itemBom: [
      {
        item: {
          _id: '6700033682e6b3c2d210c17c',
          name: 'Circuit',
          is_service: false,
          product_type: 'Subassemblies',
          tags: [],
          price: 4500,
          isPublic: true,
          is_purchased: false,
          is_manufactured: true,
          is_sold: false,
          workspace: '6610e2c38d563909b2dd1740',
          uom: '6698ee8047fe2f94745a2522',
          product_code: 'PRO-012',
          id: '6700033682e6b3c2d210c17c'
        },
        qty: 40,
        uom: {
          _id: '6698ee8047fe2f94745a2522',
          name: 'piece',
          symbol: 'pcs',
          type: 'number',
          id: '6698ee8047fe2f94745a2522'
        },
        isAvailable: false,
        inHandQty: 0,
        itemBom: [
          {
            item: {
              _id: '6700035382e6b3c2d210c1c4',
              name: 'capacitor',
              is_service: false,
              product_type: 'Raw Materials',
              tags: [],
              isPublic: true,
              is_purchased: false,
              is_manufactured: true,
              is_sold: false,
              workspace: '6610e2c38d563909b2dd1740',
              uom: '6698ee8047fe2f94745a2522',
              product_code: 'PRO-013',
              id: '6700035382e6b3c2d210c1c4'
            },
            qty: 10,
            uom: {
              _id: '6698ee8047fe2f94745a2522',
              name: 'piece',
              symbol: 'pcs',
              type: 'number',
              id: '6698ee8047fe2f94745a2522'
            },
            isAvailable: false,
            inHandQty: 0
          },
          {
            item: {
              _id: '6700043982e6b3c2d210c244',
              name: 'Board',
              is_service: false,
              product_type: 'Raw Materials',
              tags: [],
              isPublic: true,
              is_purchased: true,
              is_manufactured: false,
              is_sold: false,
              workspace: '6610e2c38d563909b2dd1740',
              uom: '6698ee8047fe2f94745a2522',
              product_code: 'PRO-014',
              id: '6700043982e6b3c2d210c244'
            },
            qty: 20,
            uom: {
              _id: '6698ee8047fe2f94745a2522',
              name: 'piece',
              symbol: 'pcs',
              type: 'number',
              id: '6698ee8047fe2f94745a2522'
            },
            isAvailable: false,
            inHandQty: 0
          },
          {
            item: {
              _id: '670004c882e6b3c2d210c2ee',
              name: 'Power Connector',
              is_service: false,
              product_type: 'Raw Materials',
              tags: [],
              isPublic: true,
              is_purchased: true,
              is_manufactured: false,
              is_sold: false,
              workspace: '6610e2c38d563909b2dd1740',
              uom: '6698ee8047fe2f94745a2522',
              product_code: 'PRO-015',
              id: '670004c882e6b3c2d210c2ee'
            },
            qty: 15,
            uom: {
              _id: '6698ee8047fe2f94745a2522',
              name: 'piece',
              symbol: 'pcs',
              type: 'number',
              id: '6698ee8047fe2f94745a2522'
            },
            isAvailable: false,
            inHandQty: 0
          }
        ]
      },
      {
        item: {
          _id: '6700121b82e6b3c2d210c921',
          name: 'heat sinks',
          is_service: false,
          product_type: 'Raw Materials',
          tags: [],
          isPublic: true,
          is_purchased: true,
          is_manufactured: false,
          is_sold: false,
          workspace: '6610e2c38d563909b2dd1740',
          uom: '6698ee8047fe2f94745a2522',
          product_code: 'PRO-017',
          id: '6700121b82e6b3c2d210c921'
        },
        qty: 20,
        uom: {
          _id: '6698ee8047fe2f94745a2522',
          name: 'piece',
          symbol: 'pcs',
          type: 'number',
          id: '6698ee8047fe2f94745a2522'
        },
        isAvailable: false,
        inHandQty: 0
      }
    ]
  },
  {
    item: {
      _id: '6700050182e6b3c2d210c338',
      name: 'Battery',
      is_service: false,
      product_type: 'Raw Materials',
      tags: [],
      isPublic: true,
      is_purchased: true,
      is_manufactured: false,
      is_sold: false,
      workspace: '6610e2c38d563909b2dd1740',
      product_code: 'PRO-016',
      id: '6700050182e6b3c2d210c338'
    },
    qty: 14,
    uom: {
      _id: '6698ee8047fe2f94745a2522',
      name: 'piece',
      symbol: 'pcs',
      type: 'number',
      id: '6698ee8047fe2f94745a2522'
    },
    isAvailable: false,
    inHandQty: 0
  }
];

const Test = () => {
  return (
    <>
      <CollapsibleTable data={sampleData} />
    </>
  );
};

export default Test;

// Recursive Row Component to handle multi-level nesting
const CollapsibleRow = ({ row, level = 0 }) => {
  const [open, setOpen] = useState(true);

  return (
    <>
      <TableRow>
        <TableCell sx={{ width: '60px', minWidth: '60px', maxWidth: '60px' }}>
          {row?.itemBom?.length > 0 ? (
            <IconButton
              aria-label="expand row"
              size="small"
              onClick={() => setOpen(!open)}
            >
              {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
            </IconButton>
          ) : (
            <div></div>
          )}
        </TableCell>
        {/* sx={{ paddingLeft: level * 10 }} */}
        <TableCell>{row?.item?.name}</TableCell>
        <TableCell>
          {row?.item?.is_purchased && 'Purchased'}
          {row?.item?.is_manufactured && 'In-House'}
        </TableCell>
        {/* remove the * 100 */}
        <TableCell>{row?.qty * 100}</TableCell>
        <TableCell> {row?.inHandQty || '-'}</TableCell>
        <TableCell>
          {row?.isAvailable ? 'Available' : 'Not Available'}
        </TableCell>
      </TableRow>

      {/* Collapse section for nested rows */}
      {row?.itemBom?.length > 0 && (
        <TableRow>
          <TableCell colSpan={7} sx={{ padding: 0 }}>
            <Collapse in={open} timeout="auto" unmountOnExit>
              <Box>
                <Table aria-label="nested table">
                  <TableBody>
                    {row?.itemBom?.map((childRow) => (
                      <CollapsibleRow
                        key={childRow?.item?._id}
                        row={childRow}
                        level={level + 1} // Increase the indentation level for nested items
                      />
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </Collapse>
          </TableCell>
        </TableRow>
      )}
    </>
  );
};

const CollapsibleTable = ({ data }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell
              sx={{ width: '60px', minWidth: '60px', maxWidth: '60px' }}
            />
            {tableHeaders?.map((header, index) => (
              <TableCell key={`${header}_${index}`}>{header}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.map((row) => (
            <CollapsibleRow key={row?.item?._id} row={row} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
