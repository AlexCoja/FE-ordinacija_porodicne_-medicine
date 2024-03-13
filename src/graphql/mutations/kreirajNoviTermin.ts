import gql from 'graphql-tag';

const KREIRAJ_NOVI_TERMIN = gql`
  mutation KreirajNoviTermin(
    $datumZakazivanja: String!
    $pacijentId: String!
    $sestraId: String!
  ) {
    kreirajNoviTermin(
      datum_zakazivanja: $datumZakazivanja
      PacijentId: $pacijentId
      SestraId: $sestraId
    ) {
      id
      datum_zakazivanja
      Pacijent
      Sestra
    }
  }
`;

export default KREIRAJ_NOVI_TERMIN;
