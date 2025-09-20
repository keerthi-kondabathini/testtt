import {
  Avatar,
  InputAdornment,
  Stack,
  Typography,
  AvatarGroup,
  Tooltip,
  Box,
  CircularProgress
} from '@mui/material';
import { useSelector } from 'react-redux';
import { useState, useEffect, useRef } from 'react';

import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import CustomPopover from 'src/components/CustomPopover';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

import { requestApi } from 'src/mocks/request';
import MemberList from './MemberList';
import { selectProjectData } from 'src/slices/projectSlice';
import InfiniteScroll from 'react-infinite-scroll-component';
import { escapeRegexSpecialChars } from 'src/services/commonService';
import CustomTextField from 'src/components/CustomFields/CustomTextField';

const renderSurplusAvatars = (surplus, handleModal) => {
  if (surplus === 0) {
    return null; // No surplus avatars, return nothing
  } else {
    return (
      <Tooltip arrow placement="top" title={`View All`}>
        <Box
          sx={{ cursor: 'pointer' }}
          component={'span'}
          onClick={handleModal}
        >
          +{surplus}
        </Box>
      </Tooltip>
    );
  }
};

const AddMember = () => {
  let isInitialRender = useRef(true);
  const [anchorEl, setAnchorEl] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const { selectedProject } = useSelector(selectProjectData);

  const getAllEmployees = async (page, searchQuery) => {
    try {
      const payload = {
        endPoint: 'user',
        pagination: true,
        page,
        limit: 10,
        query: {
          name: { $regex: escapeRegexSpecialChars(searchQuery), $options: 'i' }
        }
      };
      let response = await requestApi.getData(payload);

      if (response?.data?.data?.length) {
        const employeesArray = response?.data?.data;
        setEmployees((prevEmployees) => [...prevEmployees, ...employeesArray]);
        setHasMore(response?.data?.paginator?.hasNextPage);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllEmployees(page, searchQuery);
  }, [page]);

  useEffect(() => {
    // Skip the first render
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }

    setPage(0);
    setEmployees([]);

    let clearTime = setTimeout(() => {
      getAllEmployees(0, searchQuery);
    }, 500);

    return () => {
      clearTimeout(clearTime);
    };
  }, [searchQuery]);

  const handlePopverOpen = (event) => {
    setAnchorEl((prevAnchorEl) => (prevAnchorEl ? null : event.currentTarget));
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const fetchMoreData = () => {
    setPage((prevPage) => prevPage + 1);
  };

  return (
    <>
      <AvatarGroup
        max={3}
        renderSurplus={(surplus) =>
          renderSurplusAvatars(surplus, handlePopverOpen)
        }
      >
        {selectedProject?.team?.map((emp) => (
          <Tooltip arrow placement="top" key={emp.id} title={emp.name}>
            <Avatar
              sx={{
                width: 30,
                height: 30
              }}
              src={emp.image}
            />
          </Tooltip>
        ))}
        <Tooltip arrow placement="top" title="More">
          <Avatar
            sx={{
              width: 30,
              height: 30,
              cursor: 'pointer'
            }}
            onClick={handlePopverOpen}
            variant="circular"
          >
            <MoreHorizIcon color="primary" />
          </Avatar>
        </Tooltip>
      </AvatarGroup>

      <CustomPopover
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handlePopverOpen}
      >
        <Stack spacing={1} p={2} sx={{}}>
          <Typography variant="subtitle1">Add Members</Typography>

          <CustomTextField
            label="Search Members"
            variant="outlined"
            value={searchQuery}
            onChange={handleSearchChange}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <FilterAltOutlinedIcon color="primary" />
                </InputAdornment>
              )
            }}
          />
          <Typography variant="subtitle1">All Members</Typography>
          <InfiniteScroll
            dataLength={employees.length}
            next={fetchMoreData}
            hasMore={hasMore}
            height={300}
            loader={
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  marginY: 2
                }}
              >
                <CircularProgress size={18} />
              </Box>
            }
          >
            <Stack spacing={1}>
              {employees?.map((employee) => (
                <MemberList employee={employee} key={employee.id} />
              ))}
            </Stack>
          </InfiniteScroll>
        </Stack>
      </CustomPopover>
    </>
  );
};

export default AddMember;
