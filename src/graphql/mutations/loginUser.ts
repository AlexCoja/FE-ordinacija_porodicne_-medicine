import gql from 'graphql-tag';

const LOGIN_USER = gql`
  mutation LoginUser($email: String!, $password: String!) {
    loginUser: prijavaKorisnika(email: $email, lozinka: $password) {
      id
      firstName: ime
      lastName: prezime
      email
      isActive: aktivan
      userRole: ulogaKorisnika
    }
  }
`;

export default LOGIN_USER;
