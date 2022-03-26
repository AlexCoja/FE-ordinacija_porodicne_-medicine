import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useKycStateUpdate = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const updateKYCStatus = useCallback(
    async (currentState: string) => {
      const jwtToken = localStorage.getItem('accessToken');

      setLoading(true);

      try {
        const result = await APIService.updateKycState(jwtToken, currentState);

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

  return [updateKYCStatus, { data, loading, error }] as const;
};
