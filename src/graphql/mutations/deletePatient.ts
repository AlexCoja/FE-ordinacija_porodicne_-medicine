import gql from 'graphql-tag';

const DELETE_PATIENT = gql`
  mutation DeletePatient($patientId: String!) {
    deletePatient: izbrisiPacijenta(id: $patientId) {
      id
      firstName: ime
      lastName: prezime
      nationalId: jmbg
      dateOfBirth: datum_rodjenja
      phoneNumber: broj_telefona
    }
  }
`;

export default DELETE_PATIENT;
