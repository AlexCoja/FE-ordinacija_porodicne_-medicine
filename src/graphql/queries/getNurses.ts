import gql from 'graphql-tag';

const GET_NURSES = gql`
  query GetNurses {
    nurses: listaSvihSestara {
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

export default GET_NURSES;
