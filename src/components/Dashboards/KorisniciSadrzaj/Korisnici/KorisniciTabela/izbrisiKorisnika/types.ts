export type IzbrisanKorisnikTipovi = {
  id: string;
};

export type IzbrisiKorisnikTipovi = {
  isOpen: boolean;
  id: string;
  setIzbrisiKorisnika: (value: IzbrisanKorisnikTipovi) => void;
};
