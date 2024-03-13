import gql from 'graphql-tag';

const IZBRISI_DIJAGNOZU = gql`
  mutation IzbrisiDijagnozu($izbrisiDijagnozuId: String!) {
    izbrisiDijagnozu(id: $izbrisiDijagnozuId) {
      id
      naziv_dijagnoze
      createdAt
    }
  }
`;

export default IZBRISI_DIJAGNOZU;
