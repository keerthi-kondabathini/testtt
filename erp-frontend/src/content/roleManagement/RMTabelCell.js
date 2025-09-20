import React, { useEffect, useState } from 'react';
import { Checkbox, CircularProgress, Skeleton, TableCell } from '@mui/material';
import { requestApi } from 'src/mocks/request';

const RMTableCell = ({ route, roleType }) => {
  const [routeRole, setRouteRole] = useState([]);
  const [loading, setLoading] = useState(true);
  const isMountedRef = React.useRef(true);

  const createRouteRole = async (id) => {
    try {
      setLoading(true);
      const response = await requestApi.createData({
        endPoint: 'routerole',
        data: { roleId: roleType?.id, routeId: id }
      });
      // console.log('created');
      if (isMountedRef.current && response?.status === 'SUCCESS') {
        setRouteRole((prevRoles) => [...prevRoles, response?.data]);
      } else {
        console.error(response?.message);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false); // Set loading to false after creating or updating data, whether successful or not
    }
  };
  const updateRouteRole = async (isDeleted, id) => {
    try {
      setLoading(true);
      const response = await requestApi.updateData({
        endPoint: 'routerole',
        data: { isDeleted, isActive: isDeleted ? false : true },
        id
      });

      if (isMountedRef.current && response?.status === 'SUCCESS') {
        setRouteRole((prevRoles) =>
          prevRoles.map((item) =>
            item.id === response?.data?.id ? response?.data : item
          )
        );
      } else {
        console.error(response?.message);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false); // Set loading to false after creating or updating data, whether successful or not
    }
  };

  const handleChange = async (event) => {
    const isChecked = event.target.checked;

    for (const routeId of route) {
      const foundObj = routeRole.find((routeR) => routeR.routeId === routeId);

      if (foundObj) {
        await updateRouteRole(isChecked ? false : true, foundObj.id);
      } else {
        await createRouteRole(routeId);
      }
    }
  };

  const fetchPermission = async (routeId) => {
    try {
      const response = await requestApi.getData({
        endPoint: 'routerole',
        query: { roleId: roleType?.id, routeId: routeId }
      });

      if (isMountedRef.current && response?.status === 'SUCCESS') {
        setRouteRole((prevRoles) => [...prevRoles, response?.data?.data[0]]);
      } else {
        console.error(response?.message);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    isMountedRef.current = true;

    // if (route) {
    //   route.forEach((routeId) => fetchPermission(routeId));
    // }
    const fetchData = async () => {
      setLoading(true); // Set loading to true when fetching data
      if (route) {
        for (const routeId of route) {
          await fetchPermission(routeId);
        }
      }
      setLoading(false); // Set loading to false after fetching data
    };

    fetchData();

    // Cleanup function
    return () => {
      isMountedRef.current = false;
      setRouteRole([]);
    };
  }, [route, roleType]);

  return (
    <TableCell>
      {loading ? (
        <Skeleton animation="wave" variant="rect" width={20} height={20} /> // Skeleton loader
      ) : (
        <Checkbox
          onChange={handleChange}
          checked={routeRole.length > 0 && !routeRole[0]?.isDeleted}
        />
      )}
    </TableCell>
  );
};

export default RMTableCell;
