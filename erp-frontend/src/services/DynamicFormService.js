import { REMOVE_FIELDS } from 'src/constant/constant';
import { createDataAsync, updateDataAsync } from 'src/slices/dynamicSlice';
import * as Yup from 'yup';
import { getFieldType } from './commonService';
import { toast } from 'react-toastify';
import { sanitizeFormData } from 'src/utils/sanitizeFormData';

export const initializeFormValues = ({
  schema,
  fieldNames,
  selectedRowData = null,
  inputValue = null,
  fieldShow = null
}) => {
  if (!schema || !fieldNames) {
    return { initialValues: null, validationSchema: null };
  }

  const initialValues = {};
  const validationSchema = {};
  fieldNames.forEach((item) => {
    const propertyValue = Boolean(
      selectedRowData && selectedRowData[item] !== undefined
    );

    switch (schema[item]?.instance) {
      case 'String':
        initialValues[item] = propertyValue
          ? selectedRowData[item]
          : schema[item]?.enumValues.length > 0
          ? schema[item]?.options?.default || ''
          : inputValue && fieldShow && item === fieldShow
          ? inputValue
          : '';
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.string().required(`${item} is required`)
          : Yup.string();

        break;

      case 'Array':
        initialValues[item] = propertyValue ? selectedRowData[item] : [];
        const isArray = schema[item]?.instance === 'Array';
        const isArrayWithObjectID =
          isArray && schema[item]?.$embeddedSchemaType?.instance === 'ObjectID';
        const isArrayWithMultipleProperties =
          !isArrayWithObjectID &&
          schema[item]?.$embeddedSchemaType?.schema &&
          Object.keys(schema[item]?.$embeddedSchemaType?.schema?.paths)
            ?.length > 0;

        if (isArrayWithObjectID) {
          const requireArrayOption =
            schema[item]?.$embeddedSchemaType?.options?.require;
          validationSchema[item] = requireArrayOption
            ? Yup.array().of(Yup.string().required(`${item} is required`))
            : Yup.array();
        } else if (isArrayWithMultipleProperties) {
          const paths = schema[item]?.$embeddedSchemaType?.schema?.paths;
          // console.log(paths, 'paths');
          const validationRules = {};

          // Iterate over each property and construct validation rules
          Object.keys(paths).forEach((path) => {
            const instance = paths[path]?.instance;
            const requireOption = paths[path]?.options?.required;
            const isArrayWithObjectID =
              instance === 'Array' &&
              paths[path]?.$embeddedSchemaType?.instance === 'ObjectID';
            const requireArrayOption =
              isArrayWithObjectID &&
              paths[path]?.$embeddedSchemaType?.options?.required;

            if (isArrayWithObjectID && requireArrayOption) {
              validationRules[path] = Yup.array().of(
                Yup.string().required(`${path} is required`)
              );
            } else if (requireOption) {
              switch (instance) {
                case 'String':
                  validationRules[path] = Yup.string().required(
                    `${path} is required`
                  );
                  break;
                case 'Number':
                  validationRules[path] = Yup.number().required(
                    `${path} is required`
                  );
                  break;
                case 'Date':
                  validationRules[path] = Yup.date().required(
                    `${path} is required`
                  );
                  break;
                case 'ObjectID':
                  validationRules[path] = Yup.object({
                    id: Yup.string().required(`${path} is required`)
                  });
                  break;
                default:
                  console.log('Unhandled instance type:', instance);
              }
            }
          });

          // Create a Yup object schema with the constructed validation rules for each property
          validationSchema[item] = Yup.array().of(
            Yup.object().shape(validationRules)
          );
        } else {
          validationSchema[item] = schema[item]?.$embeddedSchemaType?.options
            ?.required
            ? Yup.array().min(1, `${item} must have at least one element`)
            : Yup.array();
        }

        break;
      case 'Object':
        const nestedFields = schema[item]?.schema;
        const nestedInitialValues = {};
        const nestedValidationSchema = {};

        Object.keys(nestedFields).forEach((nestedField) => {
          const { isArray } = getFieldType(nestedField, nestedFields);

          if (propertyValue) {
            // Check if the field value is present
            if (selectedRowData?.[item]?.[nestedField]) {
              nestedInitialValues[nestedField] =
                selectedRowData[item][nestedField];
            } else {
              // If the field value is not present and it is an array, set it to an empty array
              nestedInitialValues[nestedField] = isArray ? [] : '';
            }

            // nestedValidationSchema[nestedField] = nestedFields[nestedField]
            //   ?.options?.required
            //   ? Yup.string().required(`${nestedField} is required`)
            //   : Yup.string();
          } else {
            // If propertyValue is not true, set initial values to blank strings or empty arrays
            nestedInitialValues[nestedField] = isArray ? [] : '';

            // nestedValidationSchema[nestedField] = nestedFields[nestedField]
            //   ?.options?.required
            //   ? Yup.string().required(`${nestedField} is required`)
            //   : Yup.string();
          }
        });

        initialValues[item] = nestedInitialValues;
        validationSchema[item] = Yup.object().shape(nestedValidationSchema);
        break;

      case 'Boolean':
        initialValues[item] = propertyValue
          ? selectedRowData[item]
          : schema[item]?.options?.default !== undefined
          ? schema[item]?.options?.default
          : '';
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.boolean().required(`${item} is required`)
          : Yup.boolean();
        break;
      case 'Date':
        initialValues[item] = propertyValue ? selectedRowData[item] : '';
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.date().required(`${item} is required`)
          : Yup.date().nullable(true);
        break;

      case 'Mixed':
        initialValues[item] = propertyValue ? selectedRowData[item] : '';
        break;

      case 'ObjectID':
        initialValues[item] = propertyValue ? selectedRowData[item] : '';
        // validationSchema[item] = schema[item]?.options?.required
        //   ? Yup.object({
        //       id: Yup.string().required(`${item} is required`)
        //     })
        //   : Yup.object({
        //       id: Yup.string()
        //     });
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.object({
              id: Yup.string().required(`${item} is required`)
            })
          : Yup.object({
              id: Yup.string()
            }).nullable();

        break;
      case 'Number': // Add a case for Number fields
        initialValues[item] = propertyValue
          ? selectedRowData[item]
          : schema[item]?.options?.enum?.length > 0
          ? schema[item]?.options?.default || ''
          : '';
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.number().required(`${item} is required`)
          : Yup.number();
        break;
      default:
        break;
    }
  });

  return {
    initialValues,
    validationSchema: Yup.object().shape(validationSchema)
  };
};

export const handleOnSubmit = async (
  values,
  {
    dispatch,
    fieldNames,
    schema,
    selectedRowData = null,
    entity,
    isOptionCreate = false
  }
) => {
  try {
    console.log(values, 'beforeSanitizeData');
    const { set, unset, createData } = sanitizeFormData(
      values,
      schema,
      fieldNames
    );
    // For update: use $set and $unset
    const sanitizedUpdateData = {
      $set: set,
      $unset: unset
    };

    // For create: use plain object
    const sanitizedCreateData = createData;

    console.log(
      selectedRowData ? sanitizedUpdateData : sanitizedCreateData,
      'afterSanitizeData'
    );

    if (selectedRowData) {
      const actionPayload = {
        endPoint: entity,
        data: sanitizedUpdateData
      };

      dispatch(
        updateDataAsync({
          ...actionPayload,
          id: selectedRowData.id
        })
      );
    } else {
      if (Object.keys(sanitizedCreateData).length === 0) {
        // Show a toast message if sanitizedCreateData is empty
        toast.error('Cannot create: no valid data provided.');
        return;
      }
      const actionPayload = {
        endPoint: entity,
        data: sanitizedCreateData,
        isOptionCreate
      };

      dispatch(createDataAsync(actionPayload));
    }
  } catch (err) {
    console.error(err);
  }
};

export const getFieldName = ({
  allfieldName,
  selectedRowData = null,
  entitySetting
}) => {
  allfieldName = allfieldName.filter(
    (fieldName) => !REMOVE_FIELDS.includes(fieldName)
  );
  if (selectedRowData) {
    return entitySetting?.edit_fields?.length > 0
      ? entitySetting?.edit_fields
      : allfieldName;
  } else {
    return entitySetting?.create_fields?.length > 0
      ? entitySetting?.create_fields
      : allfieldName;
  }
};
