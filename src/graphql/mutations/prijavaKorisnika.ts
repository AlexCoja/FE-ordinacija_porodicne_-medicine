import gql from 'graphql-tag';

const PRIJAVA_KORISNIKA = gql`
  mutation PrijavaKorisnika($email: String!, $lozinka: String!) {
    prijavaKorisnika(email: $email, lozinka: $lozinka) {
      id
      ime
      prezime
      email
      aktivan
      ulogaKorisnika
    }
  }
`;

export default PRIJAVA_KORISNIKA;
