import { ARRAY, BOOLEAN, NUMBERORDATE, STRING } from 'src/constant/constant';

export const getOperators = (schema, column) => {
  const columnType = schema[column]?.instance;

  switch (columnType) {
    case 'String':
    case 'ObjectID':
      return STRING;
    case 'Boolean':
      return BOOLEAN;
    case 'Array':
      return ARRAY;
    case 'Number':
    case 'Date':
      return NUMBERORDATE;
    default:
      return [];
  }
};
