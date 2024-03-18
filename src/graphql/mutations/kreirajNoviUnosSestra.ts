import gql from 'graphql-tag';

const KREIRAJ_NOVI_UNOS_SESTRE = gql`
  mutation KreirajNoviUnosSestra(
    $ime: String!
    $prezime: String!
    $jmbg: String!
    $datumRodjenja: String!
    $brojTelefona: String!
    $akitvan: Boolean!
  ) {
    kreirajNoviUnosSestra(
      ime: $ime
      prezime: $prezime
      jmbg: $jmbg
      datum_rodjenja: $datumRodjenja
      broj_telefona: $brojTelefona
      akitvan: $akitvan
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

export default KREIRAJ_NOVI_UNOS_SESTRE;
