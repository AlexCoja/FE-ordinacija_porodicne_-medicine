import gql from 'graphql-tag';

const KREIRAJ_DIJAGNOZU = gql`
  mutation KreirajDijagnozu($nazivDijagnoze: String!) {
    kreirajDijagnozu(naziv_dijagnoze: $nazivDijagnoze) {
      id
      naziv_dijagnoze
    }
  }
`;

export default KREIRAJ_DIJAGNOZU;
