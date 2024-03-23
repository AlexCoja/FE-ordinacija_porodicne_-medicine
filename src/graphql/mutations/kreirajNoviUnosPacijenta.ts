import gql from 'graphql-tag';

const KREIRAJ_NOVI_UNOS_PACIJENTA = gql`
  mutation KreirajNoviUnosPacijenta(
    $ime: String!
    $prezime: String!
    $jmbg: String!
    $datumRodjenja: String!
    $brojTelefona: String!
    $aktivan: Boolean!
  ) {
    kreirajNoviUnosPacijenta(
      ime: $ime
      prezime: $prezime
      jmbg: $jmbg
      datum_rodjenja: $datumRodjenja
      broj_telefona: $brojTelefona
      aktivan: $aktivan
    ) {
      id
      ime
      prezime
      jmbg
      datum_rodjenja
      broj_telefona
      createdAt
      aktivan
    }
  }
`;

export default KREIRAJ_NOVI_UNOS_PACIJENTA;
