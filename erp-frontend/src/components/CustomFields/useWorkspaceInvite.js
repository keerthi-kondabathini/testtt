import { useState } from 'react';
import useRefMounted from 'src/hooks/useRefMounted';
import { requestApi } from 'src/mocks/request';

const useWorkspaceInvite = () => {
  const isMounted = useRefMounted();
  const [errors, setErrors] = useState(null);
  const [isSubmitting, setSubmitting] = useState(false);

  const handleInvite = async (values, handleResponse) => {
    setSubmitting(true);
    try {
      const response = await requestApi.createData({
        endPoint: 'workspace_invitations',
        data: values
      });
      if (response.status === 'SUCCESS') {
        return handleResponse(response.data);
      }
      handleResponse(response);
    } catch (error) {
      console.log(error, 'Error Sending Invitation');
      if (isMounted.current) {
        setErrors({ submit: error?.message });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return {
    isSubmitting,
    handleInvite
  };
};

export default useWorkspaceInvite;
