import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { CryptoCurrencyTypes } from '@/services/api/api.types';

export const useCryptoCurrency = () => {
  const { data, setData, loading, setLoading, error, setError } =
    useApi<CryptoCurrencyTypes>();

  const jwtToken = localStorage.getItem('accessToken');

  const getCryptoCurrency = useCallback(async () => {
    setLoading(true);

    try {
      const result = await APIService.getCryptoCurrency(jwtToken);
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
  }, [setError, setLoading, setData]);

  return [getCryptoCurrency, { data, loading, error }] as const;
};
