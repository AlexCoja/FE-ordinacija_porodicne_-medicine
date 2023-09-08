export type DodajNovogPacijentaTipovi = {
  isOpen: boolean;
  setIsNoviPacijent?: (value: boolean) => void;
};

export type PacijentiTipovi = {
  ime: string;
  prezime: string;
  jmbg: string;
  datum_rodjenja: string;
  broj_telefona: string;
};
