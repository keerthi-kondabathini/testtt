import {
  Autocomplete,
  Drawer,
  TextField,
  createFilterOptions
} from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';
import useRefMounted from 'src/hooks/useRefMounted';
import { requestApi } from 'src/mocks/request';
import AddOptions from '../GetFieldBasedOnSchema/DTAutocomplete/AddOptions';

const filter = createFilterOptions();

export const AutocompleteField = ({
  fieldName,
  label,
  value,
  onChange,
  fieldShow = 'name',
  endPoint,
  isMultiple = false,
  fieldProps,
  populate = null,
  disabled = false
}) => {
  const [options, setOptions] = useState(isMultiple ? value || [] : [value]);
  const [query, setQuery] = useState('');
  const isTyping = useRef(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const isMounted = useRefMounted();

  const handleFetchOption = useCallback(async () => {
    if (!isTyping.current) return;
    try {
      setLoading(true);
      const queryObject = { [fieldShow]: { $regex: query, $options: 'i' } };
      const response = await requestApi.getData({
        endPoint,
        query: queryObject,
        select: ['name'],
        pagination: true,
        populate
      });

      if (isMounted.current) {
        if (response?.status === 'SUCCESS') {
          let newOptions = response?.data?.data || [];
          if (value && Array.isArray(value)) {
            let filterOption = newOptions.filter(
              (newOption) =>
                !value.some(
                  (existingOption) => existingOption?.id === newOption?.id
                )
            );
            newOptions = [...filterOption, ...value];
          }
          setOptions(newOptions);
        } else {
          if (isMounted.current) {
            setOptions(() => (value && Array.isArray(value) ? value : []));
          }
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  }, [endPoint, fieldShow, isMounted, query, value, populate]);

  useEffect(() => {
    let clearTime = setTimeout(() => {
      handleFetchOption();
    }, 500);
    return () => {
      clearTimeout(clearTime);
    };
  }, [query, handleFetchOption]);

  const handleOptionDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const handleFocus = () => {
    isTyping.current = true;
  };

  const handleBlur = () => {
    isTyping.current = false;
  };

  const handleQueryChange = (event, value) => {
    setQuery(value);
    if (value?.toLowerCase() === query?.toLowerCase()) {
      isTyping.current = false;
    }
  };

  const handOnOpen = () => {
    isTyping.current = true;
    handleFetchOption();
  };

  const handleOnChange = (event, newValue) => {
    if (newValue && newValue.inputValue) {
      handleOptionDrawer(); // Open the drawer when "Add" option is selected
    } else {
      onChange(fieldName, newValue);
    }
  };

  return (
    <>
      <Autocomplete
        fullWidth={true}
        disabled={disabled}
        freeSolo
        filterOptions={(options, params) => {
          const filtered = filter(options, params);
          if (params.inputValue !== '') {
            filtered.push({
              inputValue: params.inputValue,
              title: `Add "${params.inputValue}"`
            });
          }
          return filtered;
        }}
        disablePortal={false}
        clearOnBlur
        multiple={isMultiple}
        options={options}
        value={value || (isMultiple ? [] : null)}
        inputValue={query}
        onOpen={handOnOpen}
        onChange={handleOnChange}
        onInputChange={handleQueryChange}
        loading={loading}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => {
          if (typeof option === 'string') {
            return option;
          }
          if (option?.inputValue) {
            return option?.title;
          }
          return option?.[fieldShow || 'id'] || '';
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            {...fieldProps}
            label={label}
            inputProps={{ ...params.inputProps, name: fieldName }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        )}
      />
      <Drawer
        sx={{ zIndex: 2000 }}
        anchor="right"
        open={drawerOpen}
        onClose={handleOptionDrawer}
      >
        <AddOptions
          handleFetchOption={handleFetchOption}
          endPoint={endPoint}
          handleDrawerClose={handleOptionDrawer}
          inputValue={query}
        />
      </Drawer>
    </>
  );
};
