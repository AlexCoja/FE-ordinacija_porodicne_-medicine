import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useAddNewAddress = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const addNewAddresses = useCallback(
    async (adresses: string) => {
      const jwtToken = localStorage.getItem('accessToken');

      setLoading(true);

      try {
        const result = await APIService.addNewAddresses(jwtToken, adresses);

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

  return [addNewAddresses, { data, loading, error }] as const;
};
