import gql from 'graphql-tag';

const GET_USERS = gql`
  query GetUsers {
    users: listaSvihKorisnika {
      id
      firstName: ime
      lastName: prezime
      email
      userRole: ulogaKorisnika
      isActive: aktivan
    }
  }
`;

export default GET_USERS;
