import gql from 'graphql-tag';

const AZURIRAJ_DOKTORA = gql`
  mutation AzurirajDoktora(
    $azurirajDoktoraId: String!
    $ime: String
    $prezime: String
    $jmbg: String
    $datumRodjenja: String
    $brojTelefona: String
  ) {
    azurirajDoktora(
      id: $azurirajDoktoraId
      ime: $ime
      prezime: $prezime
      jmbg: $jmbg
      datum_rodjenja: $datumRodjenja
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

export default AZURIRAJ_DOKTORA;
