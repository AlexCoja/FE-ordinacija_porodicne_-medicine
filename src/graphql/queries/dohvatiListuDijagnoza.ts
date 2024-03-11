import gql from 'graphql-tag';

const DOHVATI_LISTU_DIJAGNOZA = gql`
  query ListaSvihDijagnoza {
    listaSvihDijagnoza {
      id
      naziv_dijagnoze
    }
  }
`;

export default DOHVATI_LISTU_DIJAGNOZA;
