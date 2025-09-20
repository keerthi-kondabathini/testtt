import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getEntityPageSchemaAsync,
  getEntityPageSettingAsync,
  selectAppConfigData
} from 'src/slices/appConfigSlice';
import useRefMounted from './useRefMounted';

const useEntityPageConfig = (entity) => {
  const dispatch = useDispatch();
  const isMounted = useRefMounted();
  const [isFetching, setFetching] = useState(false);
  const { entityPageConfigs } = useSelector(selectAppConfigData);
  const { schema, entitySetting } = useMemo(() => {
    const schema = entityPageConfigs?.[entity]?.schema || null;
    const entitySetting = entityPageConfigs?.[entity]?.setting || null;
    if (schema) {
      setFetching(false);
    }
    return { schema, entitySetting };
  }, [entityPageConfigs, entity]);

  useEffect(() => {
    if (!entity || schema) {
      setFetching(false);
      return;
    }
    const fetchEntityConfig = async () => {
      setFetching(true);
      try {
        await Promise.all([
          dispatch(
            getEntityPageSchemaAsync({ storekey: entity, endPoint: entity })
          ),
          dispatch(
            getEntityPageSettingAsync({
              storekey: entity,
              endPoint: 'setting',
              query: { entity }
            })
          )
        ]);
      } finally {
        if (isMounted.current) setFetching(false);
      }
    };
    fetchEntityConfig();
  }, [dispatch, entity, schema]);

  return { schema, entitySetting, isFetching };
};

export default useEntityPageConfig;
