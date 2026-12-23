import gql from 'graphql-tag';

const CREATE_USER = gql`
  mutation CreateUser(
    $firstName: String!
    $lastName: String!
    $email: String!
    $password: String!
    $roleId: String!
    $isActive: Boolean!
  ) {
    createUser: kreirajNovogKorisnika(
      ime: $firstName
      prezime: $lastName
      email: $email
      lozinka: $password
      UlogeId: $roleId
      akitvan: $isActive
    ) {
      id
      firstName: ime
      lastName: prezime
      email
      password: lozinka
      roleId: UlogeId
      isActive: aktivan
    }
  }
`;

export default CREATE_USER;
