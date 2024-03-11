import gql from 'graphql-tag';

const AZURIRAJ_ZAKAZANI_TERMIN = gql`
  mutation AzurirajTermin(
    $azurirajTerminId: String!
    $datumZakazivanja: String!
    $pacijentId: String
    $sestraId: String
  ) {
    azurirajTermin(
      id: $azurirajTerminId
      datum_zakazivanja: $datumZakazivanja
      PacijentId: $pacijentId
      SestraId: $sestraId
    ) {
      id
      datum_zakazivanja
      PacijentId
      SestraId
    }
  }
`;

export default AZURIRAJ_ZAKAZANI_TERMIN;
