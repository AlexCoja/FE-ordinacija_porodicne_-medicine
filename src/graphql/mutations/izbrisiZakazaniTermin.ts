import gql from 'graphql-tag';

const IZBRISI_ZAKAZANI_TERMIN = gql`
  mutation IzbrisiZakazaniTermin($izbrisiZakazaniTerminId: String!) {
    izbrisiZakazaniTermin(id: $izbrisiZakazaniTerminId) {
      id
      datum_zakazivanja
      Pacijent
      Sestra
    }
  }
`;

export default IZBRISI_ZAKAZANI_TERMIN;
