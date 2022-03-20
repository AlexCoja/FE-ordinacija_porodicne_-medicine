import { createContext, useContext } from 'react';

export type TwoFactorAuthContextTypes = {
  is2FV: boolean;
  set2FV: (is2FV: boolean) => void;
};

export const TwoFactorAuthContext = createContext<TwoFactorAuthContextTypes>({
  is2FV: false,
  set2FV: () => {}
});

export const useTwoFactorAuthContext = () => useContext(TwoFactorAuthContext);
