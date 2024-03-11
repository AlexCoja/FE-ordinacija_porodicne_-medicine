import gql from 'graphql-tag';

const AZURIRAJ_PREGLED = gql`
  mutation AzurirajPregledEntitet(
    $azurirajPregledEntitetId: String!
    $pacijentId: String
    $doktorId: String
    $dijagnozaId: String
  ) {
    azurirajPregledEntitet(
      id: $azurirajPregledEntitetId
      PacijentId: $pacijentId
      DoktorId: $doktorId
      DijagnozaId: $dijagnozaId
    ) {
      id
      PacijentId
      DoktorId
      DijagnozaId
    }
  }
`;

export default AZURIRAJ_PREGLED;
