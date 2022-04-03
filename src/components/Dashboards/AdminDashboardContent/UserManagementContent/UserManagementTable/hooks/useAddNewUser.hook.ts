import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';
import { AddNewUserTypes } from '@/services/api/api.types';

export const useAddNewUser = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const addNewUser = useCallback(
    async (email: string, role: number) => {
      const jwtToken = localStorage.getItem('accessToken');

      setLoading(true);

      const data: AddNewUserTypes = {
        email: email,
        roles: [role]
      };

      try {
        const result = await APIService.addNewUser(jwtToken, data);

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

  return [addNewUser, { data, loading, error }] as const;
};
