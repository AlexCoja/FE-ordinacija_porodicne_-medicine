import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useGDPR = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const anonymiseUser = useCallback(
    async (userId: string) => {
      const jwtToken = localStorage.getItem('accessToken');

      setLoading(true);

      try {
        const result = await APIService.anonymiseUser(jwtToken, userId);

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

  return [anonymiseUser, { data, loading, error }] as const;
};
