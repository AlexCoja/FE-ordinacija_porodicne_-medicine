import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useTransactionActions = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const updateTransactionState = useCallback(
    async (state: string, transactionId: number) => {
      const jwtToken = localStorage.getItem('accessToken');

      setLoading(true);

      try {
        const result =
          state === 'Success'
            ? await APIService.confirmTransaction(jwtToken, transactionId)
            : await APIService.cancelTransaction(jwtToken, transactionId);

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

  return [updateTransactionState, { data, loading, error }] as const;
};
