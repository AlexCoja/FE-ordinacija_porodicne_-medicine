import gql from 'graphql-tag';

const GET_ROLES = gql`
  query GetRoles {
    roles: listaSvihUloga {
      id
      name: naziv
    }
  }
`;

export default GET_ROLES;
