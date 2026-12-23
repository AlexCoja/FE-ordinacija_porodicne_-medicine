import gql from 'graphql-tag';

const REQUEST_PASSWORD_RESET = gql`
  mutation RequestPasswordReset($email: String!) {
    requestPasswordReset: zahtijevZaPromjenuLozinke(email: $email) {
      id
      firstName: ime
      lastName: prezime
      email
      password: lozinka
      userRole: ulogaKorisnika
      isActive: aktivan
    }
  }
`;

export default REQUEST_PASSWORD_RESET;
