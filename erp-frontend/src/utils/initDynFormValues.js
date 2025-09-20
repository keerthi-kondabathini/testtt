import { getFieldType } from 'src/services/commonService';
import * as Yup from 'yup';

export const initDynFormValues = ({ schema, fieldNames, formData }) => {
  if (!schema || !fieldNames) {
    return { initialValues: null, validationSchema: null };
  }

  const initialValues = {};
  const validationSchema = {};
  fieldNames.forEach((item) => {
    const propertyValue = Boolean(formData && formData[item] !== undefined);
    // console.log()
    switch (schema[item]?.instance) {
      case 'String':
        initialValues[item] = propertyValue
          ? formData[item]
          : schema[item]?.defaultValue
          ? schema[item]?.defaultValue
          : '';
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.string().required(`${item} is required`)
          : Yup.string();

        break;

      case 'Array':
        initialValues[item] = propertyValue ? formData[item] : [];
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
            schema[item]?.$embeddedSchemaType?.options?.required;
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
            if (formData?.[item]?.[nestedField]) {
              nestedInitialValues[nestedField] = formData[item][nestedField];
            } else {
              // If the field value is not present and it is an array, set it to an empty array
              nestedInitialValues[nestedField] = isArray ? [] : '';
            }
          } else {
            // If propertyValue is not true, set initial values to blank strings or empty arrays
            nestedInitialValues[nestedField] = isArray ? [] : '';
          }
        });

        initialValues[item] = nestedInitialValues;
        validationSchema[item] = Yup.object().shape(nestedValidationSchema);
        break;

      case 'Boolean':
        initialValues[item] = propertyValue
          ? formData[item]
          : schema[item]?.defaultValue !== undefined
          ? schema[item]?.defaultValue
          : '';
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.boolean().required(`${item} is required`)
          : Yup.boolean();
        break;
      case 'Date':
        initialValues[item] = propertyValue ? formData[item] : '';
        validationSchema[item] = schema[item]?.options?.required
          ? Yup.date().required(`${item} is required`)
          : Yup.date().nullable(true);
        break;

      case 'Mixed':
        initialValues[item] = propertyValue ? formData[item] : '';
        break;

      case 'ObjectID':
        initialValues[item] = propertyValue ? formData[item] : '';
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
          ? formData[item]
          : schema[item]?.defaultValue > 0
          ? schema[item]?.defaultValue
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
