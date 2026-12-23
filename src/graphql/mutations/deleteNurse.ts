import gql from 'graphql-tag';

const DELETE_NURSE = gql`
  mutation DeleteNurse($nurseId: String!) {
    deleteNurse: izbrisiSestraEntitet(id: $nurseId) {
      id
      firstName: ime
      lastName: prezime
      nationalId: jmbg
      dateOfBirth: datum_rodjenja
      phoneNumber: broj_telefona
    }
  }
`;

export default DELETE_NURSE;
