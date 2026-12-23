import gql from 'graphql-tag';

const CREATE_PATIENT = gql`
  mutation CreatePatient(
    $firstName: String!
    $lastName: String!
    $nationalId: String!
    $dateOfBirth: String!
    $phoneNumber: String!
    $isActive: Boolean!
  ) {
    createPatient: kreirajNoviUnosPacijenta(
      ime: $firstName
      prezime: $lastName
      jmbg: $nationalId
      datum_rodjenja: $dateOfBirth
      broj_telefona: $phoneNumber
      aktivan: $isActive
    ) {
      id
      firstName: ime
      lastName: prezime
      nationalId: jmbg
      dateOfBirth: datum_rodjenja
      phoneNumber: broj_telefona
      createdAt
      isActive: aktivan
    }
  }
`;

export default CREATE_PATIENT;
