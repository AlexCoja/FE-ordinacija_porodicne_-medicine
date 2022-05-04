import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useUserReports = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const getUserReport = useCallback(
    async (startDate: string, endDate: string) => {
      const jwtToken = localStorage.getItem('accessToken');

      setLoading(true);

      try {
        const result = await APIService.getUserReport(
          jwtToken,
          startDate,
          endDate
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

  return [getUserReport, { data, loading, error }] as const;
};
