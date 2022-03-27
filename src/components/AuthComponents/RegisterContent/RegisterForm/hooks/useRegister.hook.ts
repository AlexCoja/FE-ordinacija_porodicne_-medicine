import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import {
  RegisterResponseData,
  RegisterDataParams
} from '@/services/api/api.types';

export const useRegister = () => {
  const { data, setData, loading, setLoading, error, setError } =
    useApi<RegisterResponseData>();

  const userRegistration = useCallback(
    async (RegisterData: RegisterDataParams) => {
      setLoading(true);

      try {
        const result = await APIService.registration(RegisterData);
        if (!result.errors) {
          setData(result);
        } else {
          setError(result.errors);
        }

        setLoading(false);
      } catch (e: any) {
        setError(e);
        setLoading(false);
      }
    },
    [setError, setLoading, setData]
  );

  return [userRegistration, { data, loading, error }] as const;
};
