import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const use2FV = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const update2FV = useCallback(async () => {
    const jwtToken = localStorage.getItem('accessToken');

    setLoading(true);

    try {
      const result = await APIService.enable2FV(jwtToken);
      if (result) {
        console.log(
          '🚀 ~ file: useRegister.hook.ts ~ line 26 ~ result',
          result
        );
        setData(result);
      } else {
        setData(undefined);
      }

      setLoading(false);
    } catch (e: any) {
      setError(e.message);
      setLoading(false);
      setData('2FV enabiling failed!');
    }
  }, [setError, setLoading, setData]);

  return [update2FV, { data, loading, error }] as const;
};
