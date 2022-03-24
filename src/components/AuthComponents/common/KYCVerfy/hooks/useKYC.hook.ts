import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';
import { useDispatch } from '@/store';
import {
  updateCryptoAddress,
  updateKYCState
} from '@/slices/kycVerified.slice';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { KYCSumSubTypes } from '@/services/api/api.types';

export const useKYC = () => {
  const {} = useApi<KYCSumSubTypes>();
  const dispatch = useDispatch();

  const updateKYCStatus = useCallback(async (userID: string | string[]) => {
    try {
      const result: KYCSumSubTypes = await APIService.checkKYCStatus(userID);
      if (result) {
        dispatch(updateKYCState(result.state));
        dispatch(updateCryptoAddress(result.address));
        localStorage.setItem('currentState', result.state);
        localStorage.setItem('currentAddress', result.address);
      }
    } catch (e: any) {
      console.log(e.message);
    }
  }, []);

  return [updateKYCStatus] as const;
};
