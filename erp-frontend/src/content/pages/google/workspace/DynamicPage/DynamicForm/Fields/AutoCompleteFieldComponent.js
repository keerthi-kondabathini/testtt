import { Autocomplete, Grid, TextField } from '@mui/material';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { requestApi } from 'src/mocks/request';
import { useSelector } from 'react-redux';
import useRefMounted from 'src/hooks/useRefMounted';
import { selectCollectionSetting } from 'src/slices/settingSlice';

const AutoCompleteFieldComponent = ({
  fieldName,
  schema,
  setFieldValue,
  values,
  errors,
  touched,
  handleBlur,
  isArrayWithObjectID
}) => {
  const [options, setOptions] = useState([]);
  const [query, setQuery] = useState('');
  const collectionSetting = useSelector(selectCollectionSetting);
  const [loading, setLoading] = useState(false);
  const isMounted = useRefMounted();
  const getOption = async (
    searchValue,
    populateFieldName,
    fieldToSearch,
    select
  ) => {
    setLoading(true);
    const endPoint = isArrayWithObjectID
      ? schema[populateFieldName]?.caster?.options?.ref
      : schema[populateFieldName]?.options?.ref;

    const queryObject = searchValue
      ? { [fieldToSearch]: { $regex: searchValue, $options: 'i' } }
      : {};

    try {
      const response = await requestApi.getData({
        endPoint,
        query: queryObject,
        select
      });

      if (isMounted.current) {
        if (response?.status === 'SUCCESS') {
          setOptions((prevOptions) => {
            let newOptions = response?.data?.data || [];
            if (values[fieldName] && Array.isArray(values[fieldName])) {
              let filterOption = newOptions.filter(
                (newOption) =>
                  !values[fieldName].some(
                    (existingOption) => existingOption.id === newOption.id
                  )
              );
              newOptions = [...filterOption, ...values[fieldName]];
            }

            return newOptions;
          });
        } else {
          if (isMounted.current) {
            setOptions((preValue) =>
              values[fieldName] && Array.isArray(values[fieldName])
                ? values[fieldName]
                : []
            );
            console.error(response?.message);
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
  };

  const propertyName = useMemo(() => {
    return collectionSetting?.populate_fields?.find(
      (populateFieldItem) => populateFieldItem.populate_field === fieldName
    );
  }, [collectionSetting, fieldName]);

  useEffect(() => {
    let clearTime = setTimeout(() => {
      if (propertyName) {
        // if (query !== '') {
        let select = [propertyName.field_show];
        getOption(
          query,
          propertyName.populate_field,
          propertyName.field_show,
          select
        );
        // }
      } else {
        if (options.length === 0) {
          let select = ['id'];
          getOption(null, fieldName, null, select);
        }
      }
    }, 500);
    return () => {
      clearTimeout(clearTime);
    };
  }, [collectionSetting, query, fieldName, propertyName]);

  return (
    <Grid item xs={12} md={6}>
      <Autocomplete
        disablePortal
        multiple={isArrayWithObjectID}
        id={fieldName}
        options={options}
        value={values[fieldName] || null}
        inputValue={query}
        onBlur={handleBlur}
        onChange={(event, value) => setFieldValue(fieldName, value)}
        onInputChange={(event, value) => setQuery(value)}
        loading={loading}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) =>
          option
            ? option?.[propertyName && propertyName?.field_show] ||
              option?.id ||
              ''
            : ''
        }
        renderInput={(params) => (
          <TextField
            error={Boolean(touched[fieldName] && errors[fieldName]?.id)}
            helperText={(touched[fieldName] && errors[fieldName]?.id) || ''}
            {...params}
            label={fieldName}
          />
        )}
      />
    </Grid>
  );
};

export default AutoCompleteFieldComponent;
