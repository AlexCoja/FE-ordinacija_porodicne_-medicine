import gql from 'graphql-tag';

const GET_PATIENTS = gql`
  query GetPatients {
    patients: listaSvihPacijenata {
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

export default GET_PATIENTS;
