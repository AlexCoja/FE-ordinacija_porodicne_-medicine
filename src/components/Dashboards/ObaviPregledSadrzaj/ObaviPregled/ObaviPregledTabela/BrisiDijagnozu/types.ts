export type BrisiDijagnozuTip = {
  id: string;
};

export type BrisiDijagnozuTipovi = {
  isOpen: boolean;
  id: string;
  setBrisiDijagnozu: (value: BrisiDijagnozuTip) => void;
};
