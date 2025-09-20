import React, { useEffect, useState } from 'react';
import { TableCell, TableRow } from '@mui/material';
import RMTableCell from './RMTabelCell';
import { requestApi } from 'src/mocks/request';

const tableHeads = ['create', 'list', 'update', 'delete'];

const RMTabelRow = ({ endPoint, platformType, roleType, page, limit }) => {
  const [routes, setRoutes] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchRoutes = async () => {
      try {
        const response = await requestApi.getData({
          endPoint: 'projectroute',
          query: { uri: { $regex: `${platformType}/${endPoint}` } }
        });

        if (isMounted && response?.status === 'SUCCESS') {
          const datas = response?.data?.data;

          const resultObject = {
            create: [],
            list: [],
            update: [],
            delete: []
          };

          datas.forEach((data) => {
            const uri = `${platformType}/${endPoint}`;

            if (data.uri === `${uri}/create` || data.uri === `${uri}/addBulk`) {
              resultObject.create.push(data?.id);
            }

            if (
              data.uri === `${uri}/list` ||
              data.uri === `${uri}/:id` ||
              data.uri === `${uri}/count`
            ) {
              resultObject.list.push(data?.id);
            }

            if (
              data.uri === `${uri}/update/:id` ||
              data.uri === `${uri}/partial-update/:id` ||
              data.uri === `${uri}/updateBulk`
            ) {
              resultObject.update.push(data?.id);
            }

            if (
              data.uri === `${uri}/softdelete/:id` ||
              data.uri === `${uri}/delete/:id` ||
              data.uri === `${uri}/softDeleteMany` ||
              data.uri === `${uri}/deleteMany`
            ) {
              resultObject.delete.push(data?.id);
            }
          });

          if (isMounted) {
            setRoutes(resultObject);
          }
        } else {
          console.log(response?.message);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchRoutes();

    return () => {
      isMounted = false; // Cleanup function to prevent state update on unmounted component
    };
  }, [platformType, page, limit, endPoint]);

  return (
    <TableRow>
      <TableCell colSpan={2}>{endPoint}</TableCell>
      {routes &&
        tableHeads.map((tableHead, index) => (
          <RMTableCell
            key={`tableHead_${index}`}
            route={routes[tableHead]}
            roleType={roleType}
            platformType={platformType}
          />
        ))}
    </TableRow>
  );
};

export default RMTabelRow;
