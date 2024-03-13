import gql from 'graphql-tag';

const KREIRAJ_NOVI_UNOS_SESTRE = gql`
  mutation KreirajNoviUnosSestra(
    $ime: String!
    $prezime: String!
    $jmbg: String!
    $datumRodjenja: String!
    $brojTelefona: String!
  ) {
    kreirajNoviUnosSestra(
      ime: $ime
      prezime: $prezime
      jmbg: $jmbg
      datum_rodjenja: $datumRodjenja
      broj_telefona: $brojTelefona
    ) {
      id
      ime
      prezime
      jmbg
      datum_rodjenja
      broj_telefona
    }
  }
`;

export default KREIRAJ_NOVI_UNOS_SESTRE;
