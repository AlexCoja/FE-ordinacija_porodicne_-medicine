import gql from 'graphql-tag';

const KREIRAJ_NOVI_PREGLED = gql`
  mutation KreirajNoviPregledEntitet(
    $pacijentId: String!
    $doktorId: String!
    $dijagnozaId: String!
  ) {
    kreirajNoviPregledEntitet(
      PacijentId: $pacijentId
      DoktorId: $doktorId
      DijagnozaId: $dijagnozaId
    ) {
      id
      Pacijent
      Doktor
      Dijagnoza
      createdAt
    }
  }
`;

export default KREIRAJ_NOVI_PREGLED;
