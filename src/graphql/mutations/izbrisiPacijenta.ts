import gql from 'graphql-tag';

const IZBRISI_PACIJENTA = gql`
  mutation IzbrisiPacijenta($izbrisiPacijentaId: String!) {
    izbrisiPacijenta(id: $izbrisiPacijentaId) {
      id
      ime
      prezime
      jmbg
      datum_rodjenja
      broj_telefona
    }
  }
`;

export default IZBRISI_PACIJENTA;
