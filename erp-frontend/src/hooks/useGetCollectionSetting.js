import { useState, useCallback } from 'react';
import { requestApi } from 'src/mocks/request';

const useGetCollectionSetting = () => {
  const [collectionSetting, setCollectionSetting] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCollectionSetting = useCallback(async (entity) => {
    if (!entity) {
      setError('Entity cannot be blank');
      return;
    }

    setLoading(true);
    const payload = {
      endPoint: 'setting',
      query: { entity }
    };

    try {
      const response = await requestApi.getData(payload);
      if (response?.status === 'SUCCESS') {
        const transformedSettings = response?.data?.data.reduce(
          (result, setting) => {
            const { setting_type, data } = setting;
            if (Array.isArray(data)) {
              result[setting_type] = data || [];
            } else {
              result[setting_type] = data || {};
            }
            return result;
          },
          {}
        );
        setCollectionSetting(transformedSettings);
        setError(null); // Clear any previous errors
      } else {
        console.log(response?.message);
        setError(response?.message);
      }
    } catch (error) {
      console.log(error.message);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { collectionSetting, loading, error, fetchCollectionSetting };
};

export default useGetCollectionSetting;

// import { useState, useEffect } from 'react';
// import { requestApi } from 'src/mocks/request';

// const useGetCollectionSetting = (endPoint) => {
//   const [collectionSetting, setCollectionSetting] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchCollectionSetting = async () => {
//       setLoading(true);
//       const payload = {
//         endPoint: 'setting',
//         query: { entity: endPoint }
//       };

//       try {
//         const response = await requestApi.getData(payload);
//         if (response?.status === 'SUCCESS') {
//           const transformedSettings = response?.data?.data.reduce(
//             (result, setting) => {
//               const { setting_type, data } = setting;
//               if (Array.isArray(data)) {
//                 result[setting_type] = data || [];
//               } else {
//                 result[setting_type] = data || {};
//               }
//               return result;
//             },
//             {}
//           );
//           setCollectionSetting(transformedSettings);
//         } else {
//           console.log(response?.message);
//           setError(response?.message);
//         }
//       } catch (error) {
//         console.log(error.message);
//         setError(error.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (endPoint) fetchCollectionSetting();
//   }, [endPoint]);

//   return { collectionSetting, loading, error };
// };

// export default useGetCollectionSetting;
