import gql from 'graphql-tag';

const UPDATE_PATIENT = gql`
  mutation UpdatePatient(
    $patientId: String!
    $firstName: String
    $lastName: String
    $nationalId: String
    $dateOfBirth: String
    $phoneNumber: String
  ) {
    updatePatient: azurirajPacijenta(
      id: $patientId
      ime: $firstName
      prezime: $lastName
      jmbg: $nationalId
      datum_rodjenja: $dateOfBirth
      broj_telefona: $phoneNumber
    ) {
      id
      firstName: ime
      lastName: prezime
      nationalId: jmbg
      dateOfBirth: datum_rodjenja
      phoneNumber: broj_telefona
    }
  }
`;

export default UPDATE_PATIENT;
