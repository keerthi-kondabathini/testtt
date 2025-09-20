import { useState } from 'react';
import useRefMounted from 'src/hooks/useRefMounted';
import { useCallback } from 'react';
import { requestApi } from 'src/mocks/request';
import { useEffect } from 'react';
import useFetchData from './useFetchData';

const customViewPageEntities = [
  // 'purchase_request',
  'material_request'
  // 'request_for_quotation',
  // 'grn',
  // 'purchase_order'
];
const useViewPageConfig = (entity, entitySetting, populateString, itemId) => {
  const isMounted = useRefMounted();
  const [isTempFetching, setTempFetching] = useState(true);
  const [template, setTemplate] = useState(null);
  const isCustomPage = customViewPageEntities.includes(entity);

  if (template) {
    const getDataQuery = template?.content?.spec?.queries?.find(
      (item) => item.name === 'getData'
    );
    if (getDataQuery?.query?.body?.content) {
      const parsedData = JSON.parse(getDataQuery.query.body.content);
      populateString = parsedData?.options?.populate || populateString;
    }
  }

  const { data: currentItem, isFetching: isItemFetching } = useFetchData(
    {
      endPoint: entity,
      populate: populateString,
      query: { _id: itemId }
    },
    true,
    Boolean(isCustomPage || template || (!isTempFetching && !template))
  );

  const fetchTemplate = useCallback(async () => {
    const endPoint = 'view_template';
    if (isCustomPage) {
      setTempFetching(false);
      return;
    }

    try {
      setTempFetching(true);
      const viewTemplateId =
        entitySetting?.view_template_settings?.[0]?.default || null;

      // Fetch template based on viewTemplateId or entity
      const query = viewTemplateId
        ? { _id: viewTemplateId }
        : { entity, isDefault: true };

      const res = await requestApi.getData({ endPoint, query });
      const templateData = res?.data?.data?.[0] || null;

      if (!templateData) {
        const fallbackRes = await requestApi.getData({
          endPoint,
          query: { entity }
        });
        setTemplate(fallbackRes?.data?.data?.[0] || null);
      } else {
        setTemplate(templateData);
      }
    } finally {
      if (isMounted.current) setTempFetching(false);
    }
  }, [entity, entitySetting, isCustomPage, isMounted]);

  useEffect(() => {
    fetchTemplate();
  }, [fetchTemplate]);
  return {
    isLoading: isTempFetching || isItemFetching,
    isCustomPage,
    currentItem,
    template
  };
};

export default useViewPageConfig;
