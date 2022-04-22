import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useTransactionsReport = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const getTransactionReport = useCallback(
    async (startDate: string, endDate: string) => {
      const jwtToken = localStorage.getItem('accessToken');

      setLoading(true);

      try {
        const result = await APIService.getTransactionReport(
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

  return [getTransactionReport, { data, loading, error }] as const;
};
