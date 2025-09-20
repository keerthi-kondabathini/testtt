import { Grid } from "@mui/material";
import { useState } from "react";
import SearchBar from "src/components/Todos/SearchBar";

const SearchBarConatiner = () => {

    const [searchQuery, setSearchQuery] = useState('');
    const [page, setPage] = useState(1);
    return <>
        <Grid item md={6} xs={12}>
            <SearchBar
                setSearchQuery={setSearchQuery}
                searchQuery={searchQuery}
                setPage={setPage}
            />
        </Grid>
    </>
};

export default SearchBarConatiner;