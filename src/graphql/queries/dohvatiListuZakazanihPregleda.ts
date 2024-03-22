import gql from 'graphql-tag';

const DOHVATI_LISTU_ZAKAZANIH_PREGLEDA = gql`
  query ListaSvihZakazanihPregleda($listaSvihZakazanihPregledaDoktor2: String) {
    listaSvihZakazanihPregleda(Doktor: $listaSvihZakazanihPregledaDoktor2) {
      id
      datum_zakazivanja
      Pacijent
      Sestra
      Doktor
    }
  }
`;

export default DOHVATI_LISTU_ZAKAZANIH_PREGLEDA;
