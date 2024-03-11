import gql from 'graphql-tag';

const AZURIRAJ_SESTRU = gql`
  mutation AzurirajSestraEntitet(
    $azurirajSestraEntitetId: String!
    $ime: String
    $prezime: String
    $datumRodjenja: String
    $jmbg: String
    $brojTelefona: String
  ) {
    azurirajSestraEntitet(
      id: $azurirajSestraEntitetId
      ime: $ime
      prezime: $prezime
      datum_rodjenja: $datumRodjenja
      jmbg: $jmbg
      broj_telefona: $brojTelefona
    ) {
      id
      ime
      prezime
      jmbg
      datum_rodjenja
      broj_telefona
    }
  }
`;

export default AZURIRAJ_SESTRU;
