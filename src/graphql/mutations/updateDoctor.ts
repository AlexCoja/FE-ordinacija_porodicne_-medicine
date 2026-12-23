import gql from 'graphql-tag';

const UPDATE_DOCTOR = gql`
  mutation UpdateDoctor(
    $doctorId: String!
    $firstName: String
    $lastName: String
    $nationalId: String
    $dateOfBirth: String
    $phoneNumber: String
  ) {
    updateDoctor: azurirajDoktora(
      id: $doctorId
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

export default UPDATE_DOCTOR;
