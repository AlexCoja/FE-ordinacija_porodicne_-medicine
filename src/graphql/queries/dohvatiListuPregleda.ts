import gql from 'graphql-tag';

const DOHVATI_LISTU_PREGLEDA = gql`
  query ListaSvihPregleda {
    listaSvihPregleda {
      id
      Pacijent
      Doktor
      Dijagnoza
      createdAt
    }
  }
`;

export default DOHVATI_LISTU_PREGLEDA;
