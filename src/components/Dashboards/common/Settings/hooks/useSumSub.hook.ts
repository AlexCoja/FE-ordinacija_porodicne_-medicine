import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { KYCResponseTypes } from '@/services/api/api.types';

export const useSumSub = () => {
  const { data, setData, loading, setLoading, error, setError } =
    useApi<KYCResponseTypes>();

  const getSumSubAccessToken = useCallback(async () => {
    const jwtToken = localStorage.getItem('accessToken');

    setLoading(true);

    try {
      const result: KYCResponseTypes = await APIService.getSumSubAccessToken(
        jwtToken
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
      // setData('SumSub token invalid!');
    }
  }, [setError, setLoading, setData]);

  return [getSumSubAccessToken, { data, loading, error }] as const;
};
