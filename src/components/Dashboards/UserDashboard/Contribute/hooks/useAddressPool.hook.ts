import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useAddressPool = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const jwtToken = localStorage.getItem('accessToken');

  const getPaymentAddress = useCallback(
    async (currencyName: string) => {
      setLoading(true);

      try {
        const result = await APIService.getPaymentAddress(
          jwtToken,
          currencyName
        );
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

  return [getPaymentAddress, { data, loading, error }] as const;
};
