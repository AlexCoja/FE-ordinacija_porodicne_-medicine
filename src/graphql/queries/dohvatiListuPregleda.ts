import gql from 'graphql-tag';

const DOHVATI_LISTU_PREGLEDA = gql`
  query ListaSvihPregleda {
    listaSvihPregleda {
      id
      PacijentId
      DoktorId
      DijagnozaId
    }
  }
`;

export default DOHVATI_LISTU_PREGLEDA;
