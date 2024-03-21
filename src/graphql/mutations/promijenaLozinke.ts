import gql from 'graphql-tag';

const PROMJENA_LOZINKE = gql`
  mutation PromjenaLozinke(
    $promjenaLozinkeId: String!
    $lozinka: String!
    $novaLozinka: String!
  ) {
    promjenaLozinke(
      id: $promjenaLozinkeId
      lozinka: $lozinka
      novaLozinka: $novaLozinka
    ) {
      id
    }
  }
`;

export default PROMJENA_LOZINKE;
