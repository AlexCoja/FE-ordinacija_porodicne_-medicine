import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';
import { useTwoFactorAuthContext } from '@/contexts/TwoFactorAuthContext';

/* Services */
import { APIService } from 'src/services/api';

export const use2FV = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();
  const { is2FV, set2FV } = useTwoFactorAuthContext();

  const update2FV = useCallback(async () => {
    const jwtToken = localStorage.getItem('accessToken');

    setLoading(true);

    try {
      const result = is2FV
        ? await APIService.disable2FV(jwtToken)
        : await APIService.enable2FV(jwtToken);
        
      if (result) {
        set2FV(result);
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
