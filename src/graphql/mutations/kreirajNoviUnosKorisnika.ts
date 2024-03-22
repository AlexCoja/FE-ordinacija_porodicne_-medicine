import gql from 'graphql-tag';

const KREIRAJ_NOVI_UNOS_KORISNIKA = gql`
  mutation KreirajNovogKorisnika(
    $ime: String!
    $prezime: String!
    $email: String!
    $lozinka: String!
    $ulogeId: String!
    $akitvan: Boolean!
  ) {
    kreirajNovogKorisnika(
      ime: $ime
      prezime: $prezime
      email: $email
      lozinka: $lozinka
      UlogeId: $ulogeId
      akitvan: $akitvan
    ) {
      id
      ime
      prezime
      email
      lozinka
      UlogeId
      aktivan
    }
  }
`;

export default KREIRAJ_NOVI_UNOS_KORISNIKA;
