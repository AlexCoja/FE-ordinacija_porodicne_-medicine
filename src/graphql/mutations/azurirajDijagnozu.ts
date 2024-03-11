import gql from 'graphql-tag';

const AZURIRAJ_DIJAGNOZU = gql`
  mutation AzurirajDijagnozu(
    $azurirajDijagnozuId: String!
    $nazivDijagnoze: String!
  ) {
    azurirajDijagnozu(
      id: $azurirajDijagnozuId
      naziv_dijagnoze: $nazivDijagnoze
    ) {
      id
      naziv_dijagnoze
    }
  }
`;

export default AZURIRAJ_DIJAGNOZU;
