import { Button, Stack, Skeleton, CircularProgress } from '@mui/material';
import { Form, Formik, FieldArray } from 'formik';
import AddIcon from '@mui/icons-material/Add';
import useEntityPageConfig from 'src/hooks/useEntityPageConfig';
import useFetchData from 'src/hooks/useFetchData';
import ProductFields from './ProductFields';
import { useState } from 'react';
import useRefMounted from 'src/hooks/useRefMounted';
import { requestApi } from 'src/mocks/request';
import { sanitizeFormData } from 'src/utils/sanitizeFormData';

const AddStock = ({ handleModal, location, currentItem }) => {
  const { schema } = useEntityPageConfig('audit_record');
  const [submitting, setSubmitting] = useState(false);
  const isMounted = useRefMounted();
  const { data, isFetching } = useFetchData({
    endPoint: 'audit_record',
    populate: 'product location',
    query: { audit: currentItem?.id, location: location?.id }
  });
  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      const sanitizedData = values.products.reduce((acc, product) => {
        // If no id, handle create case
        if (!product.id) {
          const { createData } = sanitizeFormData(
            product,
            schema,
            Object.keys(product)
          );
          acc.push({
            ...createData,
            audit: currentItem?.id,
            warehouse: currentItem?.warehouse?.id
          });

          // If product has an id and needs to be updated
        } else if (product.id && product.isUpdate) {
          const { set, unset } = sanitizeFormData(product, schema, [
            'product',
            'location',
            'actual_quantity',
            'system_quantity',
            'reason'
          ]);
          acc.push({
            id: product.id,
            $set: set,
            $unset: unset
          });
        }

        // If no action is required, don't push anything
        return acc;
      }, []);

      const payload = {
        endPoint: 'audit_record',
        data: {
          data: sanitizedData
        }
      };

      const response = await requestApi.createBulkData(payload);
      if (response?.data) {
        handleModal();
      }
    } finally {
      if (isMounted.current) setSubmitting(false);
    }
  };

  if (!schema || isFetching) {
    return <Skeleton variant="rounded" height={100} />;
  }

  return (
    <Formik initialValues={{ products: data }} onSubmit={handleSubmit}>
      {({ values: { products } }) => (
        <Form>
          <FieldArray name="products">
            {({ push, remove }) => (
              <Stack spacing={1}>
                {products.map((product, proIdx) => (
                  <ProductFields
                    key={`product_${proIdx}`}
                    product={product}
                    proIdx={proIdx}
                    currentItem={currentItem}
                    location={location}
                    remove={remove}
                  />
                ))}
                <Stack direction={'row'} alignItems={'center'} spacing={0.5}>
                  <Button
                    startIcon={<AddIcon fontSize="small" />}
                    size="small"
                    sx={{ alignSelf: 'flex-start' }}
                    onClick={() =>
                      push({
                        product: '',
                        actual_quantity: '',
                        system_quantity: '',
                        reason: '',
                        location
                      })
                    }
                  >
                    {products.length ? 'Add More Products' : 'Add Products'}
                  </Button>
                  {products.length > 0 && (
                    <Button
                      disabled={submitting}
                      startIcon={
                        submitting && <CircularProgress size={'1rem'} />
                      }
                      size="small"
                      variant="contained"
                      type="submit"
                    >
                      Save
                    </Button>
                  )}
                </Stack>
              </Stack>
            )}
          </FieldArray>
        </Form>
      )}
    </Formik>
  );
};

export default AddStock;
