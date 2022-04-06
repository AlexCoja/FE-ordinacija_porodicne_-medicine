import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';
import { EditPropertiesTypes } from '../../PropertiesTable.types';

export const useEditProperty = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const updateProperty = useCallback(
    async (data: EditPropertiesTypes) => {
      const jwtToken = localStorage.getItem('accessToken');

      setLoading(true);

      try {
        const result = await APIService.updateProperty(jwtToken, data);

        if (result) {
          setData(result);
        } else {
          setData(undefined);
        }

        setLoading(false);
      } catch (e: any) {
        setError(e.message);
        setLoading(false);
      }
    },
    [setError, setLoading, setData]
  );

  return [updateProperty, { data, loading, error }] as const;
};
