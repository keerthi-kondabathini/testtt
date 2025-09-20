import { useEffect, useRef, useState } from 'react';
import { InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import { requestApi } from 'src/mocks/request';
import { useDispatch } from 'react-redux';
import { setGetEmployeeStatus, setEmployees } from 'src/slices/employeeSlice';

const DepartmentSearchBox = ({ handleFetchEmployee }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const dispatch = useDispatch();
  const isInitialRender = useRef(true);

  const fetchObjectIdData = async ({ endPoint, propertyName, query }) => {
    try {
      dispatch(setGetEmployeeStatus(true));
      const response = await requestApi.getData({
        endPoint,
        query
      });

      if (response.status === 'SUCCESS' && response?.data?.data) {
        const ids = response.data.data.map((item) => item.id);
        return {
          [propertyName]: {
            $in: ids
          }
        };
      } else {
        dispatch(setEmployees([]));
        console.error('Failed to fetch data', response);
        return { [propertyName]: { $in: [] } };
      }
    } catch (error) {
      console.error('Error fetching ObjectId data:', error);
      dispatch(setEmployees([]));
      return { [propertyName]: { $in: [] } };
    }
  };

  useEffect(() => {
    if (!isInitialRender.current) {
      const clearTime = setTimeout(async () => {
        let query = {
          $or: [
            { name: { $regex: searchQuery, $options: 'i' } },
            { username: { $regex: searchQuery, $options: 'i' } }
          ]
        };

        const response = await fetchObjectIdData({
          endPoint: 'user',
          query,
          propertyName: 'user'
        });
        handleFetchEmployee(response);
      }, 300);

      return () => clearTimeout(clearTime);
    } else {
      isInitialRender.current = false;
    }
  }, [searchQuery, handleFetchEmployee]);
  return (
    <CustomTextField
      size="small"
      placeholder="Type to search..."
      fullWidth={true}
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon color="secondary" />
          </InputAdornment>
        )
      }}
    />
  );
};

export default DepartmentSearchBox;
