import gql from 'graphql-tag';

const DOHVATI_LISTU_ZAKAZANIH_PREGLEDA = gql`
  query ListaSvihZakazanihPregleda {
    listaSvihZakazanihPregleda {
      id
      datum_zakazivanja
      PacijentId
      SestraId
    }
  }
`;

export default DOHVATI_LISTU_ZAKAZANIH_PREGLEDA;
