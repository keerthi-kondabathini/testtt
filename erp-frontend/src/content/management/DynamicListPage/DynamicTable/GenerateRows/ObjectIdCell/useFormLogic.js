import { useMemo, useState } from 'react';
import { REMOVE_FIELDS } from 'src/constant/constant';
import { requestApi } from 'src/mocks/request';
import { getAllRequiredFields } from 'src/services/commonService';

import { initDynamicFormValues } from 'src/utils/initDynamicFormValues';
import { sanitizeFormData } from 'src/utils/sanitizeFormData';

const useFormLogic = ({ entity, currentItem, entitySetting, schema }) => {
  const [isSubmitting, setSubmitting] = useState(false);
  let allfieldName = Object.keys(schema || {}) || [];
  const fieldNames = useMemo(() => {
    let fields = allfieldName.filter(
      (fieldName) => !REMOVE_FIELDS.includes(fieldName)
    );
    let requiredFieldNames = getAllRequiredFields(fields, schema);

    fields = entitySetting?.edit_fields || fields;
    return [...new Set([...requiredFieldNames, ...fields])];
  }, [entitySetting, allfieldName]);

  const { initialValues, validationSchema } = useMemo(
    () =>
      initDynamicFormValues({
        schema,
        fieldNames,
        currentItem
      }),
    [schema, fieldNames]
  );

  // Function to handle address creation if not created
  const handleFormSubmit = async (values) => {
    // Check if address exists and if it does not have an ID
    if (values?.address && !values.address.id) {
      const payload = {
        endPoint: 'address',
        data: values?.address
      };
      const response = await requestApi.createData(payload);
      if (response?.data) {
        values.address = response.data;
        submitForm(values);
      }
    } else {
      submitForm(values);
    }
  };

  const submitForm = async (values) => {
    setSubmitting(true);
    const { set, unset } = sanitizeFormData(values, schema, fieldNames);

    let payload = {
      endPoint: entity,
      data: {
        $set: set,
        $unset: unset
      }
    };
    await requestApi.updateData({ ...payload, id: currentItem.id });
    setSubmitting(false);
  };

  return {
    fieldNames,
    isSubmitting,
    initialValues,
    validationSchema,
    handleFormSubmit
  };
};

export default useFormLogic;
