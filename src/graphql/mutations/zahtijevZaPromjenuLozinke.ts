import gql from 'graphql-tag';

const ZAHTIJEV_ZA_PROMJENU_LOZINKE = gql`
  mutation ZahtijevZaPromjenuLozinke($email: String!) {
    zahtijevZaPromjenuLozinke(email: $email) {
      id
      ime
      prezime
      email
      lozinka
      ulogaKorisnika
      aktivan
    }
  }
`;

export default ZAHTIJEV_ZA_PROMJENU_LOZINKE;
