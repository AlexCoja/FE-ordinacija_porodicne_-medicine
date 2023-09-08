export type DodajNovogDrTipovi = {
  isOpen: boolean;
  setIsNoviDr?: (value: boolean) => void;
};

export type DoktoriTipovi = {
  ime: string;
  prezime: string;
  jmbg: string;
  datum_rodjenja: string;
  broj_telefona: string;
};
