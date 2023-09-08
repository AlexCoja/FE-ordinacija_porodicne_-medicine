export type IzbrisanTerminTipovi = {
  id: string;
};

export type IzbrisiTerminTipovi = {
  isOpen: boolean;
  id: string;
  setIzbrisanTermin: (value: IzbrisanTerminTipovi) => void;
};
