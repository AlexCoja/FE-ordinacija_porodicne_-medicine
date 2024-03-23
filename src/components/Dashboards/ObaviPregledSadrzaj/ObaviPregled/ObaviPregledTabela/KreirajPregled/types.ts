export type KreirajPregledTipovi = {
  isOpen: boolean;
  setKreirajPregled?: (value: boolean) => void;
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

export type DoktorTipovi = {
  id: string;
  ime: string;
  prezime: string;
  jmbg: string;
  datum_rodjenja: string;
  broj_telefona: string;
  createdAt: string;
  aktivan: boolean;
};

export type DijagnozaTipovi = [
  {
    id: string;
    naziv_dijagnoze: string;
  }
];

export type PregledTipovi = {
  PacijentId: string;
  DoktorId: string;
  DijagnozaId: string;
};
