import gql from 'graphql-tag';

const IZBRISI_DOKTORA = gql`
  mutation IzbrisiDoktora($izbrisiDoktoraId: String!) {
    izbrisiDoktora(id: $izbrisiDoktoraId) {
      id
      ime
      prezime
      jmbg
      datum_rodjenja
      broj_telefona
    }
  }
`;

export default IZBRISI_DOKTORA;
