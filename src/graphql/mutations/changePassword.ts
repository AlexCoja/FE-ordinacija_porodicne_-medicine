import gql from 'graphql-tag';

const CHANGE_PASSWORD = gql`
  mutation ChangePassword(
    $userId: String!
    $password: String!
    $newPassword: String!
  ) {
    changePassword: promjenaLozinke(
      id: $userId
      lozinka: $password
      novaLozinka: $newPassword
    ) {
      id
    }
  }
`;

export default CHANGE_PASSWORD;
