export type DodajNovuSestruTipovi = {
  isOpen: boolean;
  setIsNovaSestra?: (value: boolean) => void;
};

export type SestreTipovi = {
  ime: string;
  prezime: string;
  jmbg: string;
  datum_rodjenja: string;
  broj_telefona: string;
};
