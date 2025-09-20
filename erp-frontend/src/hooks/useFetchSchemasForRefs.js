import { useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { requestApi } from 'src/mocks/request';
import { getFieldType, transformSchema } from 'src/services/commonService';
import { setAllSchema } from 'src/slices/schemaSlice';

const getRefs = (schema, fieldNames) => {
  return fieldNames.reduce((acc, fieldName) => {
    const {
      isObjectID,
      isArrayWithObjectID,
      isArrayWithMultipleProperties,
      arrayWithMulProSchema,
      arrayWithMulProKeys
    } = getFieldType(fieldName, schema);

    const pushRef = (ref) => {
      if (ref && !acc.includes(ref)) {
        acc.push(ref);
      }
    };

    if (isObjectID) {
      pushRef(schema[fieldName].options.ref);
    }

    if (isArrayWithObjectID) {
      pushRef(schema[fieldName]?.$embeddedSchemaType?.options?.ref);
    }

    if (isArrayWithMultipleProperties) {
      arrayWithMulProKeys.forEach((nestedField) => {
        const {
          isObjectID: nestedObjectId,
          isArrayWithObjectID: nestedArrayWithObjectId
        } = getFieldType(nestedField, arrayWithMulProSchema);

        if (nestedObjectId) {
          pushRef(arrayWithMulProSchema[nestedField].options.ref);
        }

        if (nestedArrayWithObjectId) {
          pushRef(
            arrayWithMulProSchema[nestedField]?.$embeddedSchemaType?.options
              ?.ref
          );
        }
      });
    }

    return acc;
  }, []);
};

const useFetchSchemasForRefs = () => {
  const dispatch = useDispatch();

  const fetchSchemas = useCallback(
    async (schema, fieldNames) => {
      const refs = getRefs(schema, fieldNames);
      const fetchedSchemas = {};

      if (refs.length > 0) {
        // setLoading(true);

        try {
          await Promise.all(
            refs.map(async (endPoint) => {
              let response = await requestApi.getSchema({ endPoint });
              response = transformSchema(response.data);
              fetchedSchemas[endPoint] = response;
            })
          );

          // Return fetched schemas
          return fetchedSchemas;
        } catch (error) {
          console.error('Failed to fetch schemas:', error);
          return null;
        }
        //  finally {
        //   setLoading(false);
        // }
      }

      return null;
    },
    [dispatch]
  );

  return { fetchSchemas };
};

export default useFetchSchemasForRefs;
