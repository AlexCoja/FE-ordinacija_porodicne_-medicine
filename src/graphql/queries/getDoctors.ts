import gql from 'graphql-tag';

const GET_DOCTORS = gql`
  query GetDoctors {
    doctors: listaSvihDoktora {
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

export default GET_DOCTORS;
