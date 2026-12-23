import gql from 'graphql-tag';

const DELETE_DOCTOR = gql`
  mutation DeleteDoctor($doctorId: String!) {
    deleteDoctor: izbrisiDoktora(id: $doctorId) {
      id
      firstName: ime
      lastName: prezime
      nationalId: jmbg
      dateOfBirth: datum_rodjenja
      phoneNumber: broj_telefona
    }
  }
`;

export default DELETE_DOCTOR;
