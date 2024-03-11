import gql from 'graphql-tag';

const AZURIRAJ_PACIJENTA = gql`
  mutation AzurirajPacijenta(
    $azurirajPacijentaId: String!
    $ime: String
    $prezime: String
    $jmbg: String
    $brojTelefona: String
    $datumRodjenja: String
  ) {
    azurirajPacijenta(
      id: $azurirajPacijentaId
      ime: $ime
      prezime: $prezime
      jmbg: $jmbg
      broj_telefona: $brojTelefona
      datum_rodjenja: $datumRodjenja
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

export default AZURIRAJ_PACIJENTA;
