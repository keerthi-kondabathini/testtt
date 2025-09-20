import { Grid, Stack } from "@mui/material";
import SearchBarConatiner from "./SearchBarContainer";
import Filter from "./Filter";
import Sort from "./Sort";

const SearchFilterSort = () => {
    return <>
        <Grid item md={6} xs={12}>
            <Stack direction={{ xs: 'column', md: 'row' }} alignItems={'center'} gap={2}>
                <SearchBarConatiner />
                <Stack direction={'row'} gap={2}>
                    <Filter />
                    <Sort />
                </Stack>
            </Stack>
        </Grid>
    </>
};

export default SearchFilterSort;