export type DodajNoviTerminTipovi = {
  isOpen: boolean;
  setIsNewTermin?: (value: boolean) => void;
};

export type PacijentiTipovi = [
  {
    id: string;
    ime: string;
    prezime: string;
    jmbg: string;
    datum_rodjenja: string;
    broj_telefona: string;
  }
];

export type SestreTipovi = [
  {
    id: string;
    ime: string;
    prezime: string;
    jmbg: string;
    datum_rodjenja: string;
    broj_telefona: string;
  }
];

export type DodajTerminTipovi = {
  PacijentId: string;
  SestraId: string;
  datum_zakazivanja: string;
};
