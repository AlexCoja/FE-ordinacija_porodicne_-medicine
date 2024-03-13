import { DoktorTipovi } from './types';

export const MAIN_TITLE = 'Kreiraj pregled';
export const SUBTITLE =
  'Da biste lako i brzo kreirali pregled izaberite sa liste zeljenog pacijenta, doktora i dijagnozu koju pacijent treba';

export const CHOOSE_DOKTOR_DROPDOWN_LABEL = 'Izaberite doktora';
export const CHOOSE_PACIJENT_DROPDOWN_LABEL = 'Izaberite pacijenta';
export const CHOOSE_DIJAGNOZA_DROPDOWN_LABEL = 'Izaberite dijagnozu';

export const BANNER_SUCCESS_MESSAGE = 'Uspijesno kreiran pregled!';
export const SUBMIT_BUTTON_PLACEHOLDER = 'Kreiraj pregled';

export const PRAZNA_LISTA: DoktorTipovi = {
  id: '',
  ime: 'Leanne',
  prezime: 'Graham',
  jmbg: '1122334455667',
  datum_rodjenja: '21/12/1990',
  broj_telefona: '065/222/123',
  createdAt: '2021-12-12'
};

export const DIJAGNOZA_PRAZNA = {
  id: '',
  naziv_dijagnoze: ''
};
