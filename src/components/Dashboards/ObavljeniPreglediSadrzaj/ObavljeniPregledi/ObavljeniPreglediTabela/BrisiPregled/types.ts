export type BrisiPregledTip = {
  id: string;
};

export type BrisiPregledTipovi = {
  isOpen: boolean;
  id: string;
  setBrisiPregled: (value: BrisiPregledTip) => void;
};
