import { Grid, IconButton, Menu, MenuItem, Stack, Typography } from "@mui/material";
import SwapVertIcon from '@mui/icons-material/SwapVert';
import AlignHorizontalLeftIcon from '@mui/icons-material/AlignHorizontalLeft';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import HdrAutoOutlinedIcon from '@mui/icons-material/HdrAutoOutlined';
import EventOutlinedIcon from '@mui/icons-material/EventOutlined';
import WatchLaterOutlinedIcon from '@mui/icons-material/WatchLaterOutlined';
import { useState } from "react";


const Sort = () => {

    const [sortAnchorEl, setSortAnchorEl] = useState(null);
    const [sortMenuListAnchorEl, setSortMenuListAnchorEl] = useState(null);
    const [orderMenuAnchorEl, setOrderMenuAnchorEl] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState('Ascending');


    const sortMenuList = [
        { key: 'alphabatical', label: 'Alphabatical', icon: <HdrAutoOutlinedIcon color="primary" /> },
        { key: 'due_date', label: 'Due Date', icon: <EventOutlinedIcon color="primary" /> },
        { key: 'duration', label: 'Duration', icon: <WatchLaterOutlinedIcon color="primary" /> }
    ];

    const handleSortClick = (event) => {
        setSortAnchorEl(event.currentTarget);
    };


    const handleSortClose = () => {
        setSortAnchorEl(null);
    };

    const handleSortMenuListOpen = (event) => {
        setSortMenuListAnchorEl(event.currentTarget);
    };


    const handleSortMenuListClose = () => {
        setSortMenuListAnchorEl(null);
    };


    const handleOrderMenuListOpen = (event) => {
        setOrderMenuAnchorEl(event.currentTarget);
    };


    const handleOrderMenuListClose = () => {
        setOrderMenuAnchorEl(null);
    };




    return <>
        <Grid item md={6} xs={6}>
            <IconButton onClick={handleSortClick}>
                <SwapVertIcon color="primary" />
                <Typography variant="body2" margin={'2px'}>
                    Sort
                </Typography>
            </IconButton>
        </Grid>

        {/* Main Menu */}
        <Menu
            anchorEl={sortAnchorEl}
            open={Boolean(sortAnchorEl)}
            onClose={handleSortClose}
            PaperProps={{
                style: {
                    // maxHeight: '300px',
                    width: '450px',
                }
            }}
        >
            <Grid container>

                <Grid item xs={12} md={6} >
                    <MenuItem onClick={handleSortMenuListOpen}>
                        <SwapVertIcon color="primary" />
                        <Typography variant="body2" style={{ marginLeft: '5px' }}>
                            Sort by
                        </Typography>
                    </MenuItem>
                </Grid>
                <Grid item xs={12} md={6} >
                    <MenuItem onClick={handleOrderMenuListOpen}>
                        <AlignHorizontalLeftIcon color="primary" />
                        <Typography variant="body2" style={{ marginLeft: '5px' }}>
                            {selectedOrder === 'Ascending' ? 'Ascending' : 'Descending'}
                        </Typography>
                        {selectedOrder === 'Ascending' ? <KeyboardArrowUpIcon color="primary" sx={{ marginLeft: 1 }} /> : <KeyboardArrowDownIcon color="primary" sx={{ marginLeft: 1 }} />}

                    </MenuItem>
                </Grid>

            </Grid>

            <Grid container marginTop={1}>
                <Stack>
                    <Typography variant="body2" style={{ marginLeft: '5px' }} color={'primary'}>
                        + Add More Sort
                    </Typography>
                </Stack>

            </Grid>
        </Menu>


        {/* Sort by Menu */}
        <Menu
            anchorEl={sortMenuListAnchorEl}
            open={Boolean(sortMenuListAnchorEl)}
            onClose={handleSortMenuListClose}
        >
            {
                sortMenuList.map((option) => (
                    <MenuItem key={option.key}>
                        {option.icon}
                        <Typography variant="body2" style={{ marginLeft: '5px' }}>
                            {option.label}
                        </Typography>
                    </MenuItem>
                ))
            }
        </Menu>


        {/* Order Menu */}
        <Menu
            anchorEl={orderMenuAnchorEl}
            open={Boolean(orderMenuAnchorEl)}
            onClose={handleOrderMenuListClose}
        >
            <MenuItem onClick={() => setSelectedOrder('Ascending')}>
                <Typography variant="body2" style={{ marginLeft: '5px' }}>
                    Ascending
                </Typography>
                <KeyboardArrowUpIcon color="primary" sx={{ marginLeft: 1 }} />
            </MenuItem>
            <MenuItem onClick={() => setSelectedOrder('Descending')}>
                <Typography variant="body2" style={{ marginLeft: '5px' }}>
                    Descending
                </Typography>
                <KeyboardArrowDownIcon color="primary" sx={{ marginLeft: 1 }} />
            </MenuItem>
        </Menu>
    </>
};

export default Sort;