import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';
import { decode } from '@/utils/jwt';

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
        console.log("🚀 ~ file: useRegister.hook.ts ~ line 26 ~ result", result)
        if (result) {
          setData(result);
        } else {
          setData(undefined);
        }

        setLoading(false);
      } catch (e: any) {
        if (e.message !== 'HTTP_CALL_CANCELED_MESSAGE') {
          setError(e);
          setLoading(false);
        }
      }
    },
    [setError, setLoading, setData]
  );

  return [userRegistration, { data, loading, error }] as const;
};
