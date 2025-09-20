import { useState } from 'react';
import { requestApi } from 'src/mocks/request';

const useEntitySchema = () => {
  const [fieldNames, setFieldNames] = useState([]);
  const [schema, setSchema] = useState(null);

  const fetchSchema = async (entity) => {
    if (!entity) return;
    try {
      const response = await requestApi.getSchema({ endPoint: entity });
      if (response?.status === 200) {
        setSchema(response?.data);
        setFieldNames(Object.keys(response?.data));
      }
    } catch (error) {
      console.log(error);
    }
  };

  return { schema, fieldNames, fetchSchema };
};

export default useEntitySchema;
