import { useFormikContext } from 'formik';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { requestApi } from 'src/mocks/request';

const fetchBOM = async (product) => {
  try {
    const payload = {
      endPoint: 'bom',
      query: { product },
      populate: ['product', 'formula.item', 'formula.uom']
    };
    const response = await requestApi.getData(payload);
    const data = response?.data?.data[0];
    if (data) {
      return data;
    }
    throw new Error('BOM: No data found');
  } catch (error) {
    console.log(error.message);
    return null;
  }
};

const fetchStock = async (product, warehouse) => {
  try {
    const payload = { endPoint: 'stock', query: { product, warehouse } };
    const response = await requestApi.getData(payload);
    const data = response?.data?.data[0];
    if (data) {
      return data;
    }
    throw new Error('STOCK: No data found');
  } catch (error) {
    console.log(error.message);
    return null;
  }
};

export const useProductionPlan = () => {
  const [productBOM, setProductBOM] = useState([]);
  const [materialTableData, setMaterialTableData] = useState([]);
  const [loading, setLoading] = useState(false);
  const { values } = useFormikContext();

  const materialRequested = useMemo(
    () => values?.material_request && values?.material_request !== '',
    [values?.material_request]
  );

  const fetchMainBOM = useCallback(async () => {
    if (!values?.product?.id) return;

    setLoading(true);
    try {
      const res = await fetchBOM(values?.product?.id);
      setProductBOM(res);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [values?.product?.id]);

  useEffect(() => {
    fetchMainBOM();
  }, [fetchMainBOM]);

  const filterMaterials = useCallback(
    async (bom) => {
      const formula = bom?.formula;
      if (!formula) return [];

      return await Promise.all(
        formula?.map(async (item) => {
          const requiredQty = item?.qty * values?.quantity;
          const { source_warehouse } = values;

          const stock = await fetchStock(item?.item?.id, source_warehouse?.id);
          const inHandQty = stock ? stock?.in_hand : 0;
          const isAvailable = requiredQty <= inHandQty;
          item.requiredQty = requiredQty;

          if (materialRequested) {
            const materialRequest = values?.material_request?.items?.find(
              (row) => row?.product === item?.item?.id
            );
            item.material_request = materialRequest;
          }

          if (!isAvailable && item?.item?.is_manufactured) {
            const itemBom = await fetchBOM(item?.item?.id);
            const subMaterials = itemBom ? await filterMaterials(itemBom) : [];
            return {
              ...item,
              isAvailable,
              inHandQty,
              ...(subMaterials?.length > 0 && { itemBom: subMaterials })
            };
          }

          return { ...item, isAvailable, inHandQty };
        })
      );
    },
    [values?.quantity, values?.source_warehouse?.id, materialRequested]
  );

  useEffect(() => {
    const getMaterialTableData = async () => {
      if (!productBOM) return;
      setLoading(true);
      try {
        const filteredMaterials = await filterMaterials(productBOM);
        const materialRequest = values?.material_request?.items?.find(
          (row) => row?.product === productBOM?.product?.id
        );
        const { product, source_warehouse } = values;
        const stock = await fetchStock(product?.id, source_warehouse?.id);

        const mainProduct = {
          IsMainProduct: true,
          inHandQty: stock?.in_hand,
          item: values?.product,
          requiredQty: values?.quantity,
          reservedQty: materialRequest?.process_status?.find(
            (status) => status?.type === 'reserved'
          )?.qty,
          uom: values?.uom,
          process_status: materialRequest?.process_status
        };
        if (materialRequested) {
          const materialRequest = values?.material_request?.items?.find(
            (row) => row?.product === product?.id
          );
          mainProduct.material_request = materialRequest;
        }
        setMaterialTableData([mainProduct, ...filteredMaterials]);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getMaterialTableData();
  }, [productBOM, values, filterMaterials]);

  return {
    materialTableData,
    materialRequested,
    loading
  };
};
