import { useState, useEffect, useMemo } from 'react';
import useRefMounted from 'src/hooks/useRefMounted';
import {
  getAutoCompleteConfig,
  getOption
} from 'src/services/AutoCompleteService';
import useGetCollectionSetting from './useGetCollectionSetting';

const useAutoCompleteQuery = ({
  fieldName,
  schema,
  value,
  endPoint: entity,
  isMultiple: isArrayWithObjectID
}) => {
  const [options, setOptions] = useState([]);
  const [query, setQuery] = useState('');
  const { collectionSetting } = useGetCollectionSetting(entity);

  const [loading, setLoading] = useState(false);
  const isMounted = useRefMounted();

  const { endPoint, select, fieldShow } = useMemo(() => {
    return getAutoCompleteConfig({
      fieldName,
      isArrayWithObjectID,
      schema,
      collectionSetting
    });
  }, [collectionSetting, fieldName]);
  const handlFetchOption = () => {
    getOption({
      endPoint,
      fieldShow,
      select,
      fieldName,
      value,
      setLoading,
      setOptions,
      isMounted,
      query
    });
  };

  useEffect(() => {
    const clearTime = setTimeout(() => {
      handlFetchOption();
    }, 500);

    return () => {
      clearTimeout(clearTime);
    };
  }, [collectionSetting, query, fieldName]);

  return { query, setQuery, options, loading, fieldShow };
};

export default useAutoCompleteQuery;
