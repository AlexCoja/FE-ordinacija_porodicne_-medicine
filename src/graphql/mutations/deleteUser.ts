import gql from 'graphql-tag';

const DELETE_USER = gql`
  mutation DeleteUser($userId: String!) {
    deleteUser: izbrisiKorisnika(id: $userId) {
      id
    }
  }
`;

export default DELETE_USER;
