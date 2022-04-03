import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';
//
import { TransactionDataTypes } from '../../AllTransactionsTable/AllTransactionsTable.types';

export const useEditTransactions = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const updateCurrentTransaction = useCallback(
    async (data: TransactionDataTypes) => {
      const jwtToken = localStorage.getItem('accessToken');

      setLoading(true);

      try {
        const result = await APIService.updateCurrentTransaction(
          jwtToken,
          data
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

  return [updateCurrentTransaction, { data, loading, error }] as const;
};
