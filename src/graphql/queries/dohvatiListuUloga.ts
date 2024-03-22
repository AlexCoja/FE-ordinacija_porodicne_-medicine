import gql from 'graphql-tag';

const DOHVATI_LISTU_ULOGA = gql`
  query ListaSvihUloga {
    listaSvihUloga {
      id
      naziv
    }
  }
`;

export default DOHVATI_LISTU_ULOGA;
