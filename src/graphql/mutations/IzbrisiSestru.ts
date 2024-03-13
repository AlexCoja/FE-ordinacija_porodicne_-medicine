import gql from 'graphql-tag';

const IZBRISI_SESTRU = gql`
  mutation IzbrisiSestraEntitet($izbrisiSestraEntitetId: String!) {
    izbrisiSestraEntitet(id: $izbrisiSestraEntitetId) {
      id
      ime
      prezime
      jmbg
      datum_rodjenja
      broj_telefona
    }
  }
`;

export default IZBRISI_SESTRU;
