export type DodajNovogKorisnikaTipovi = {
  isOpen: boolean;
  setIsNewUser?: (value: boolean) => void;
};

export type KorisniciTipovi = {
  id?: string;
  ime?: string;
  prezime?: string;
  email?: string;
  ulogaKorisnika?: string;
  aktivan?: boolean;
};

export type UlogeTipovi = {
  id: string;
  naziv: string;
};
