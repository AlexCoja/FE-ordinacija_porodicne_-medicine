import gql from 'graphql-tag';

const KREIRAJ_NOVI_TERMIN = gql`
  mutation KreirajNoviTermin(
    $datumZakazivanja: String!
    $pacijentId: String!
    $sestraId: String!
    $doktor: String!
  ) {
    kreirajNoviTermin(
      datum_zakazivanja: $datumZakazivanja
      PacijentId: $pacijentId
      SestraId: $sestraId
      Doktor: $doktor
    ) {
      id
      datum_zakazivanja
      Pacijent
      Sestra
      Doktor
    }
  }
`;

export default KREIRAJ_NOVI_TERMIN;
